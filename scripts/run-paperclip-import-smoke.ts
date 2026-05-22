import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const SCRIPT_DIR = fileURLToPath(new URL(".", import.meta.url));
const REPO_ROOT = join(SCRIPT_DIR, "..");

interface HarnessContract {
	slug: string;
	paperclipPackage: string;
	demo: {
		starterProject: string;
		starterTasks: Array<{
			path: string;
			expectedArtifacts: string[];
		}>;
	};
}

function parseArgs() {
	const args = process.argv.slice(2);
	const valueAfter = (flag: string) => {
		const index = args.indexOf(flag);
		return index >= 0 ? args[index + 1] : undefined;
	};
	const positionalSlug = args.find((arg) => !arg.startsWith("-"));

	return {
		slug: valueAfter("--slug") ?? positionalSlug,
		dryRun:
			args.includes("--dry-run") ||
			process.env.PAPERCLIP_IMPORT_DRY_RUN === "1",
		skipL0: args.includes("--skip-l0"),
	};
}

function shellQuote(value: string) {
	return `'${value.replace(/'/g, "'\\''")}'`;
}

function renderCommandTemplate(
	template: string,
	inputs: { packageRoot: string; slug: string; runDir: string },
) {
	return template
		.replaceAll("{package}", shellQuote(inputs.packageRoot))
		.replaceAll("{packageRoot}", shellQuote(inputs.packageRoot))
		.replaceAll("{slug}", shellQuote(inputs.slug))
		.replaceAll("{runDir}", shellQuote(inputs.runDir));
}

function buildImportCommand(inputs: {
	packageRoot: string;
	slug: string;
	runDir: string;
}) {
	if (process.env.PAPERCLIP_IMPORT_COMMAND) {
		return renderCommandTemplate(process.env.PAPERCLIP_IMPORT_COMMAND, inputs);
	}

	if (process.env.PAPERCLIP_CMD) {
		if (process.env.PAPERCLIP_CMD.includes("{package}")) {
			return renderCommandTemplate(process.env.PAPERCLIP_CMD, inputs);
		}

		return `${process.env.PAPERCLIP_CMD} import ${shellQuote(
			inputs.packageRoot,
		)} --json`;
	}

	if (process.env.PAPERCLIP_REPO) {
		return `cd ${shellQuote(
			process.env.PAPERCLIP_REPO,
		)} && bun run paperclip -- import ${shellQuote(inputs.packageRoot)} --json`;
	}

	return null;
}

async function runProcess(command: string, cwd = REPO_ROOT) {
	const proc = Bun.spawn(["zsh", "-lc", command], {
		cwd,
		env: process.env,
		stdout: "pipe",
		stderr: "pipe",
	});
	const [stdout, stderr, exitCode] = await Promise.all([
		new Response(proc.stdout).text(),
		new Response(proc.stderr).text(),
		proc.exited,
	]);

	return { stdout, stderr, exitCode };
}

async function readHarness(slug: string) {
	const raw = await readFile(
		join(REPO_ROOT, "products", "company-templates", slug, "harness.yaml"),
		"utf-8",
	);
	return parseYaml(raw) as HarnessContract;
}

function tryParseJsonOutput(stdout: string) {
	const trimmed = stdout.trim();
	if (!trimmed) {
		return null;
	}

	try {
		return JSON.parse(trimmed) as unknown;
	} catch {
		const start = trimmed.indexOf("{");
		const end = trimmed.lastIndexOf("}");
		if (start >= 0 && end > start) {
			try {
				return JSON.parse(trimmed.slice(start, end + 1)) as unknown;
			} catch {
				return null;
			}
		}
	}

	return null;
}

function verifyImportResult(harness: HarnessContract, importResult: unknown) {
	const warnings: string[] = [];
	const errors: string[] = [];

	if (!importResult) {
		errors.push(
			"Paperclip command did not emit structured JSON; cannot verify imported company, project, or tasks",
		);
		return { passed: false, warnings, errors };
	}

	const payload = JSON.stringify(importResult).toLowerCase();
	const mustContain = [
		harness.slug,
		harness.demo.starterProject.split("/")[1] ?? harness.demo.starterProject,
		...harness.demo.starterTasks.map(
			(task) => task.path.split("/")[1] ?? task.path,
		),
	];

	for (const expected of mustContain) {
		if (!payload.includes(expected.toLowerCase())) {
			errors.push(`import result did not include expected value: ${expected}`);
		}
	}

	return { passed: errors.length === 0, warnings, errors };
}

async function writeJson(path: string, value: unknown) {
	await writeFile(path, `${JSON.stringify(value, null, 2)}\n`);
}

async function main() {
	const args = parseArgs();
	if (!args.slug) {
		console.error(
			"Usage: bun run harness:l1 -- --slug <template-slug> [--dry-run]",
		);
		process.exit(1);
	}

	const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
	const runDir = join(REPO_ROOT, ".context", "runs", args.slug, timestamp);
	await mkdir(runDir, { recursive: true });

	if (!args.skipL0) {
		const l0 = await runProcess(
			`bun run scripts/validate-template-harness.ts --slug ${shellQuote(
				args.slug,
			)}`,
		);
		await writeFile(join(runDir, "l0.stdout.log"), l0.stdout);
		await writeFile(join(runDir, "l0.stderr.log"), l0.stderr);
		if (l0.exitCode !== 0) {
			await writeJson(join(runDir, "result.json"), {
				status: "failed",
				stage: "L0",
				exitCode: l0.exitCode,
			});
			console.error(`L1 stopped because L0 failed. Run saved to ${runDir}`);
			process.exit(l0.exitCode);
		}
	}

	const harness = await readHarness(args.slug);
	const packageRoot = join(REPO_ROOT, harness.paperclipPackage);
	const command = buildImportCommand({
		packageRoot,
		slug: args.slug,
		runDir,
	});

	const plan = {
		slug: args.slug,
		runDir,
		packageRoot,
		command,
		env: {
			PAPERCLIP_IMPORT_COMMAND:
				"optional shell command template using {package}, {slug}, {runDir}",
			PAPERCLIP_CMD:
				"optional Paperclip executable; runner appends `import <package> --json`",
			PAPERCLIP_REPO:
				"optional local Paperclip repo; runner tries `bun run paperclip -- import <package> --json`",
		},
	};
	await writeJson(join(runDir, "runner-plan.json"), plan);

	if (args.dryRun || !command) {
		await writeJson(join(runDir, "result.json"), {
			status: args.dryRun ? "dry-run" : "blocked",
			stage: "L1",
			message: command
				? "Dry run only; no Paperclip import command executed."
				: "No Paperclip command configured. Set PAPERCLIP_IMPORT_COMMAND, PAPERCLIP_CMD, or PAPERCLIP_REPO.",
			plan,
		});
		console.log(`L1 ${args.dryRun ? "dry run" : "plan"} saved to ${runDir}`);
		process.exit(args.dryRun ? 0 : 2);
	}

	const importRun = await runProcess(command);
	await writeFile(join(runDir, "import.stdout.log"), importRun.stdout);
	await writeFile(join(runDir, "import.stderr.log"), importRun.stderr);

	const importResult = tryParseJsonOutput(importRun.stdout);
	if (importResult) {
		await writeJson(join(runDir, "import-result.json"), importResult);
	}

	const verification = verifyImportResult(harness, importResult);
	const status =
		importRun.exitCode === 0 && verification.passed ? "passed" : "failed";
	await writeJson(join(runDir, "result.json"), {
		status,
		stage: "L1",
		exitCode: importRun.exitCode,
		verification,
	});

	console.log(`L1 ${status}. Run saved to ${runDir}`);
	if (status !== "passed") {
		process.exit(1);
	}
}

main().catch(async (err) => {
	console.error("L1 runner failed:", err);
	process.exit(1);
});
