import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const SCRIPT_DIR = fileURLToPath(new URL(".", import.meta.url));
const REPO_ROOT = join(SCRIPT_DIR, "..");
const TEMPLATE_ROOT = join(REPO_ROOT, "products", "company-templates");

interface ValidationResult {
	slug: string;
	errors: string[];
	warnings: string[];
	skipped?: boolean;
}

interface StarterTask {
	path?: string;
	title?: string;
	expectedArtifacts?: string[];
}

interface HarnessContract {
	schemaVersion?: number;
	slug?: string;
	linearIssue?: string;
	paperclipPackage?: string;
	websitePath?: string;
	demo?: {
		title?: string;
		input?: string;
		starterProject?: string;
		starterTasks?: StarterTask[];
	};
	expectedArtifacts?: Array<{
		slug?: string;
		type?: string;
		required?: boolean;
		path?: string;
		description?: string;
	}>;
	proof?: {
		manifest?: string;
		rawRunDirectory?: string;
	};
	video?: {
		tool?: string;
		landscape?: string;
		vertical?: string;
		storyboard?: string;
	};
}

interface PaperclipConfig {
	company?: {
		slug?: string;
		name?: string;
	};
	org?: {
		agents?: Array<{
			slug?: string;
			title?: string;
			reportsTo?: string | null;
		}>;
	};
	projects?: Array<{
		slug?: string;
		path?: string;
	}>;
	tasks?: Array<{
		slug?: string;
		path?: string;
		project?: string;
	}>;
}

const SECRET_PATTERNS = [
	{
		name: "OpenAI-style API key",
		regex: /\bsk-[A-Za-z0-9_-]{20,}\b/g,
	},
	{
		name: "AWS access key",
		regex: /\bAKIA[0-9A-Z]{16}\b/g,
	},
	{
		name: "GitHub token",
		regex: /\b(?:ghp|github_pat)_[A-Za-z0-9_]{20,}\b/g,
	},
	{
		name: "Slack token",
		regex: /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/g,
	},
	{
		name: "Private key block",
		regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g,
	},
	{
		name: "Hard-coded secret assignment",
		regex:
			/\b(?:api[_-]?key|secret|token|password)\b\s*[:=]\s*["']?(?!\$\{|<|\[|your-|example|placeholder|changeme|redacted|REDACTED)([A-Za-z0-9_./+=-]{20,})/gi,
	},
];

const TEXT_EXTENSIONS = new Set([
	".md",
	".yaml",
	".yml",
	".json",
	".txt",
	".ts",
	".tsx",
]);

function parseArgs() {
	const args = process.argv.slice(2);
	const valueAfter = (flag: string) => {
		const index = args.indexOf(flag);
		return index >= 0 ? args[index + 1] : undefined;
	};
	const positionalSlug = args.find((arg) => !arg.startsWith("-"));

	return {
		all: args.includes("--all"),
		strictAll: args.includes("--strict-all"),
		slug: valueAfter("--slug") ?? positionalSlug,
	};
}

function repoRelative(path: string) {
	return relative(REPO_ROOT, path).split("/").join("/");
}

function isSafeRelativePath(path: string | undefined) {
	return Boolean(path) && !path!.startsWith("/") && !path!.includes("..");
}

async function readText(path: string) {
	return readFile(path, "utf-8");
}

async function readYamlFile<T>(path: string): Promise<T> {
	return parseYaml(await readText(path)) as T;
}

async function listTemplateSlugs() {
	const entries = await readdir(TEMPLATE_ROOT, { withFileTypes: true });
	return entries
		.filter((entry) => entry.isDirectory())
		.map((entry) => entry.name)
		.sort();
}

async function walkFiles(dir: string): Promise<string[]> {
	const entries = await readdir(dir, { withFileTypes: true });
	const files: string[] = [];

	for (const entry of entries) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...(await walkFiles(path)));
		} else if (entry.isFile()) {
			files.push(path);
		}
	}

	return files;
}

function checkRequiredPath(
	result: ValidationResult,
	label: string,
	path: string,
) {
	if (!existsSync(path)) {
		result.errors.push(`${label} missing: ${repoRelative(path)}`);
	}
}

async function checkSecrets(result: ValidationResult, templateDir: string) {
	const files = await walkFiles(templateDir);

	for (const file of files) {
		if (!TEXT_EXTENSIONS.has(extname(file))) {
			continue;
		}

		const raw = await readText(file);
		for (const pattern of SECRET_PATTERNS) {
			pattern.regex.lastIndex = 0;
			if (pattern.regex.test(raw)) {
				result.errors.push(
					`possible secret leak (${pattern.name}) in ${repoRelative(file)}`,
				);
			}
		}
	}
}

function validateProofManifest(
	result: ValidationResult,
	harness: HarnessContract,
	slug: string,
) {
	const manifestPath = harness.proof?.manifest;
	const rawRunDirectory = harness.proof?.rawRunDirectory;
	if (!manifestPath) {
		result.errors.push("proof.manifest is required");
		return;
	}

	if (!manifestPath.startsWith(`public/proof/${slug}/`)) {
		result.errors.push(
			`proof.manifest must live under public/proof/${slug}/; received ${manifestPath}`,
		);
	}

	if (!rawRunDirectory?.startsWith(`.context/runs/${slug}`)) {
		result.errors.push(
			`proof.rawRunDirectory must live under .context/runs/${slug}`,
		);
	}

	const fullPath = join(REPO_ROOT, manifestPath);
	checkRequiredPath(result, "proof manifest", fullPath);
}

async function validateTemplate(slug: string, strictAll = false) {
	const result: ValidationResult = { slug, errors: [], warnings: [] };
	const templateDir = join(TEMPLATE_ROOT, slug);
	const harnessPath = join(templateDir, "harness.yaml");

	if (!existsSync(harnessPath)) {
		if (strictAll) {
			result.errors.push(`harness.yaml missing for ${slug}`);
		} else {
			result.skipped = true;
			result.warnings.push("skipped: no harness.yaml yet");
		}
		return result;
	}

	const harness = await readYamlFile<HarnessContract>(harnessPath);

	if (harness.schemaVersion !== 1) {
		result.errors.push("schemaVersion must be 1");
	}
	if (harness.slug !== slug) {
		result.errors.push(`harness slug must match directory slug ${slug}`);
	}
	if (!harness.linearIssue?.match(/^[A-Z]+-\d+$/)) {
		result.errors.push("linearIssue must be a Linear issue identifier");
	}
	if (!harness.websitePath?.startsWith("/product/")) {
		result.errors.push("websitePath must start with /product/");
	}
	if (!isSafeRelativePath(harness.paperclipPackage)) {
		result.errors.push("paperclipPackage must be a safe relative repo path");
	}

	const packageRoot = join(REPO_ROOT, harness.paperclipPackage ?? "");
	checkRequiredPath(result, "paperclip package", packageRoot);
	checkRequiredPath(result, "COMPANY.md", join(packageRoot, "COMPANY.md"));
	checkRequiredPath(result, ".paperclip.yaml", join(packageRoot, ".paperclip.yaml"));

	if (!harness.demo?.title) {
		result.errors.push("demo.title is required");
	}
	if (!isSafeRelativePath(harness.demo?.input)) {
		result.errors.push("demo.input must be a safe relative template path");
	} else {
		checkRequiredPath(
			result,
			"demo input",
			join(templateDir, harness.demo!.input!),
		);
		checkRequiredPath(
			result,
			"demo expected outputs",
			join(dirname(join(templateDir, harness.demo!.input!)), "expected-artifacts.md"),
		);
	}
	checkRequiredPath(result, "demo directory", join(templateDir, "demo"));

	if (!isSafeRelativePath(harness.demo?.starterProject)) {
		result.errors.push("demo.starterProject must be a safe package path");
	} else {
		checkRequiredPath(
			result,
			"starter project",
			join(packageRoot, harness.demo!.starterProject!),
		);
	}

	const expectedArtifacts = harness.expectedArtifacts ?? [];
	const expectedArtifactSlugs = new Set(
		expectedArtifacts.map((artifact) => artifact.slug),
	);
	if (expectedArtifacts.length === 0) {
		result.errors.push("expectedArtifacts must contain at least one artifact");
	}
	for (const artifact of expectedArtifacts) {
		if (!artifact.slug) {
			result.errors.push("each expected artifact needs a slug");
		}
		if (!artifact.type) {
			result.errors.push(`expected artifact ${artifact.slug} needs a type`);
		}
		if (typeof artifact.required !== "boolean") {
			result.errors.push(
				`expected artifact ${artifact.slug} must declare required true/false`,
			);
		}
	}

	const starterTasks = harness.demo?.starterTasks ?? [];
	if (starterTasks.length === 0) {
		result.errors.push("demo.starterTasks must contain at least one task");
	}
	for (const task of starterTasks) {
		if (!isSafeRelativePath(task.path)) {
			result.errors.push("starter task path must be a safe package path");
			continue;
		}

		const taskPath = join(packageRoot, task.path!);
		checkRequiredPath(result, "starter task", taskPath);

		if (!task.expectedArtifacts?.length) {
			result.errors.push(`${task.path} must declare expectedArtifacts`);
		} else {
			for (const artifactSlug of task.expectedArtifacts) {
				if (!expectedArtifactSlugs.has(artifactSlug)) {
					result.errors.push(
						`${task.path} references unknown artifact ${artifactSlug}`,
					);
				}
			}
		}

		if (existsSync(taskPath)) {
			const taskText = await readText(taskPath);
			if (!/expected outputs/i.test(taskText)) {
				result.errors.push(`${task.path} must include an Expected Outputs section`);
			}
		}
	}

	const paperclipConfigPath = join(packageRoot, ".paperclip.yaml");
	if (existsSync(paperclipConfigPath)) {
		const paperclipConfig =
			await readYamlFile<PaperclipConfig>(paperclipConfigPath);
		if (paperclipConfig.company?.slug !== slug) {
			result.errors.push(".paperclip.yaml company.slug must match harness slug");
		}
		const agents = paperclipConfig.org?.agents ?? [];
		if (agents.length === 0) {
			result.errors.push(".paperclip.yaml must declare org.agents");
		}
		for (const agent of agents) {
			if (!agent.slug) {
				result.errors.push(".paperclip.yaml agent missing slug");
				continue;
			}
			checkRequiredPath(
				result,
				`agent ${agent.slug} AGENTS.md`,
				join(packageRoot, "agents", agent.slug, "AGENTS.md"),
			);
		}

		for (const project of paperclipConfig.projects ?? []) {
			if (project.path) {
				checkRequiredPath(
					result,
					`project ${project.slug ?? project.path}`,
					join(packageRoot, project.path),
				);
			}
		}
		for (const task of paperclipConfig.tasks ?? []) {
			if (task.path) {
				checkRequiredPath(
					result,
					`task ${task.slug ?? task.path}`,
					join(packageRoot, task.path),
				);
			}
		}
	}

	if (existsSync(join(packageRoot, "paperclip.manifest.json"))) {
		result.warnings.push(
			"paperclip.manifest.json exists for CLI compatibility only; harness uses markdown and .paperclip.yaml as source of truth",
		);
	}

	validateProofManifest(result, harness, slug);

	if (harness.video?.tool !== "hyperframes") {
		result.errors.push("video.tool must be hyperframes");
	}
	if (!harness.video?.landscape) {
		result.errors.push("video.landscape path is required");
	}

	await checkSecrets(result, templateDir);

	return result;
}

function printResult(result: ValidationResult) {
	const status = result.skipped
		? "SKIP"
		: result.errors.length
			? "FAIL"
			: "PASS";
	console.log(`${status} ${result.slug}`);

	for (const warning of result.warnings) {
		console.log(`  warn: ${warning}`);
	}
	for (const error of result.errors) {
		console.log(`  error: ${error}`);
	}
}

async function main() {
	const args = parseArgs();
	if (!args.slug && !args.all) {
		console.error(
			"Usage: bun run harness:l0 -- --slug <template-slug> | --all [--strict-all]",
		);
		process.exit(1);
	}

	const slugs = args.all ? await listTemplateSlugs() : [args.slug!];
	const results = [];

	for (const slug of slugs) {
		if (!existsSync(join(TEMPLATE_ROOT, slug))) {
			results.push({
				slug,
				errors: [`template directory not found: ${slug}`],
				warnings: [],
			});
			continue;
		}

		results.push(await validateTemplate(slug, args.strictAll));
	}

	for (const result of results) {
		printResult(result);
	}

	const failed = results.some((result) => result.errors.length > 0);
	const passed = results.filter(
		(result) => !result.skipped && result.errors.length === 0,
	).length;
	const skipped = results.filter((result) => result.skipped).length;

	console.log(
		`\nL0 complete: ${passed} passed, ${skipped} skipped, ${
			results.length - passed - skipped
		} failed`,
	);

	if (failed) {
		process.exit(1);
	}
}

main().catch((err) => {
	console.error("L0 validator failed:", err);
	process.exit(1);
});
