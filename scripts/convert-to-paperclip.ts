/**
 * convert-to-paperclip.ts
 *
 * Generates Paperclip-compatible files at build time so every ClipMarts
 * product ZIP is one-command importable into Paperclip.
 *
 * - company-templates → paperclip/COMPANY.md + paperclip/agents/<id>/AGENTS.md
 * - claude-configs    → SKILL.md wrapper around CLAUDE.md
 * - mcp-bundles       → SKILL.md wrapper with embedded mcp-config.json
 * - workflow-recipes   → SKILL.md wrapper with embedded workflow.yaml
 * - agent-skills      → already compatible (no-op)
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { readFile, readdir, stat } from "node:fs/promises";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const SCRIPT_DIR = fileURLToPath(new URL(".", import.meta.url));
const PRODUCTS_DIR = join(SCRIPT_DIR, "..", "products");

// ── Types ──

interface CompanyAgent {
	id: string;
	role: string;
	skills?: string[];
	reports_to?: string | null;
}

interface CompanyYaml {
	name: string;
	version: string;
	description: string;
	agents: CompanyAgent[];
}

// ── Helpers ──

function slugToTitle(slug: string): string {
	return slug
		.split("-")
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
		.join(" ");
}

async function readTextFile(path: string): Promise<string | null> {
	try {
		return await readFile(path, "utf-8");
	} catch {
		return null;
	}
}

function readExistingGeneratedAt(path: string): string {
	try {
		const existing = JSON.parse(readFileSync(path, "utf-8")) as {
			generatedAt?: unknown;
		};
		if (typeof existing.generatedAt === "string") {
			return existing.generatedAt;
		}
	} catch {
		// Missing or invalid manifests get a fresh timestamp.
	}

	return new Date().toISOString();
}

// ── Company Templates ──

async function convertCompanyTemplate(dir: string): Promise<number> {
	const companyYamlPath = join(dir, "company.yaml");
	const raw = await readTextFile(companyYamlPath);
	if (!raw) {
		console.warn(`  SKIP ${basename(dir)} — no company.yaml`);
		return 0;
	}

	const company = parseYaml(raw) as CompanyYaml;
	const slug = company.name || basename(dir);
	const readmeContent = (await readTextFile(join(dir, "README.md"))) ?? "";

	// Create paperclip/ output directory
	const paperclipDir = join(dir, "paperclip");
	mkdirSync(paperclipDir, { recursive: true });

	// Generate COMPANY.md
	const agentSlugs = company.agents.map((a) => a.id);
	const companyMd = [
		"---",
		"schema: agentcompanies/v1",
		"kind: company",
		`slug: ${slug}`,
		`name: ${slugToTitle(slug)}`,
		`description: ${company.description}`,
		`agents: [${agentSlugs.join(", ")}]`,
		"---",
		"",
		readmeContent,
	].join("\n");

	writeFileSync(join(paperclipDir, "COMPANY.md"), companyMd);

	// Find the manager (reports_to: null) so we can fill in missing relationships
	const managerSlug =
		company.agents.find((a) => a.reports_to === null)?.id ?? null;

	// Resolve each agent's reportsTo: explicit value > infer to manager > null
	function resolveReportsTo(agent: CompanyAgent): string | null {
		// Explicitly set to null → this is the manager
		if (agent.reports_to === null) return null;
		// Explicitly set to a slug → use it
		if (agent.reports_to) return agent.reports_to;
		// Not set → default to reporting to the manager (if one exists and it's not self)
		if (managerSlug && agent.id !== managerSlug) return managerSlug;
		return null;
	}

	// Generate AGENTS.md per agent
	let generated = 1; // count COMPANY.md
	const agentsDir = join(paperclipDir, "agents");

	for (const agent of company.agents) {
		const agentOutDir = join(agentsDir, agent.id);
		mkdirSync(agentOutDir, { recursive: true });

		const agentContent =
			(await readTextFile(join(dir, "agents", `${agent.id}.md`))) ?? "";

		const reportsTo = resolveReportsTo(agent);
		const frontmatterLines = [
			"---",
			`name: "${slugToTitle(agent.id)}"`,
			`title: "${agent.role}"`,
		];
		if (reportsTo) {
			frontmatterLines.push(`reportsTo: "${reportsTo}"`);
		}
		frontmatterLines.push("---");

		const agentMd = [...frontmatterLines, "", agentContent].join("\n");

		writeFileSync(join(agentOutDir, "AGENTS.md"), agentMd);
		generated++;
	}

	// Generate paperclip.manifest.json (required by published npx paperclipai CLI)
	const manifestAgentEntries = company.agents.map((agent) => {
		const reportsTo = resolveReportsTo(agent);
		return {
			slug: agent.id,
			name: slugToTitle(agent.id),
			path: `agents/${agent.id}/AGENTS.md`,
			skills: agent.skills ?? [],
			role: reportsTo === null ? "ceo" : "general",
			title: agent.role,
			icon: null,
			capabilities: null,
			reportsToSlug: reportsTo,
			adapterType: "claude_local",
			adapterConfig: {},
			runtimeConfig: {},
			permissions: {},
			budgetMonthlyCents: 0,
			metadata: null,
		};
	});

	const manifestPath = join(paperclipDir, "paperclip.manifest.json");
	const manifest = {
		schemaVersion: 3,
		generatedAt: readExistingGeneratedAt(manifestPath),
		source: null,
		includes: {
			company: true,
			agents: true,
			projects: false,
			issues: false,
			skills: false,
		},
		company: {
			path: "COMPANY.md",
			name: slugToTitle(slug),
			description: company.description,
			brandColor: null,
			logoPath: null,
			requireBoardApprovalForNewAgents: true,
		},
		agents: manifestAgentEntries,
		requiredSecrets: [],
	};
	writeFileSync(
		manifestPath,
		JSON.stringify(manifest, null, 2),
	);
	generated++;

	return generated;
}

// ── Skill Wrapper (claude-configs, mcp-bundles, workflow-recipes) ──

async function wrapAsSkill(
	dir: string,
	category: string,
): Promise<number> {
	const slug = basename(dir);
	let name = slugToTitle(slug);
	let description = "";
	let body = "";

	if (category === "claude-configs") {
		const claudeMd = await readTextFile(join(dir, "CLAUDE.md"));
		if (!claudeMd) {
			console.warn(`  SKIP ${slug} — no CLAUDE.md`);
			return 0;
		}
		// Extract first heading or first line as description
		const firstLine = claudeMd
			.split("\n")
			.find((l) => l.startsWith("# "));
		if (firstLine) {
			name = firstLine.replace(/^#\s+/, "").replace(/CLAUDE\.md\s*--?\s*/, "").trim();
		}
		description = `Claude Code configuration: ${name}`;
		body = claudeMd;
	} else if (category === "mcp-bundles") {
		const readme = (await readTextFile(join(dir, "README.md"))) ?? "";
		const mcpConfig = await readTextFile(join(dir, "mcp-config.json"));

		const firstLine = readme
			.split("\n")
			.find((l) => l.startsWith("# "));
		if (firstLine) {
			name = firstLine.replace(/^#\s+/, "").trim();
		}
		description = `MCP server bundle: ${name}`;

		body = readme;
		if (mcpConfig) {
			body +=
				"\n\n## MCP Configuration\n\n```json\n" + mcpConfig + "\n```\n";
		}
	} else if (category === "workflow-recipes") {
		const readme = (await readTextFile(join(dir, "README.md"))) ?? "";
		const workflowYaml = await readTextFile(join(dir, "workflow.yaml"));

		const firstLine = readme
			.split("\n")
			.find((l) => l.startsWith("# "));
		if (firstLine) {
			name = firstLine.replace(/^#\s+/, "").trim();
		}
		description = `Workflow recipe: ${name}`;

		body = readme;
		if (workflowYaml) {
			body +=
				"\n\n## Workflow Definition\n\n```yaml\n" +
				workflowYaml +
				"\n```\n";
		}
	}

	const skillMd = [
		"---",
		`name: ${name}`,
		`description: ${description}`,
		`slug: ${slug}`,
		"---",
		"",
		body,
	].join("\n");

	writeFileSync(join(dir, "SKILL.md"), skillMd);
	return 1;
}

// ── Main ──

async function convertAll() {
	const categories = await readdir(PRODUCTS_DIR);
	let totalGenerated = 0;

	for (const category of categories) {
		const categoryPath = join(PRODUCTS_DIR, category);
		const info = await stat(categoryPath);
		if (!info.isDirectory()) continue;

		// agent-skills already have SKILL.md — skip
		if (category === "agent-skills") {
			console.log(`${category}: already Paperclip-compatible, skipping`);
			continue;
		}

		console.log(`\n${category}:`);
		const slugs = await readdir(categoryPath);

		for (const slug of slugs) {
			const slugPath = join(categoryPath, slug);
			const slugInfo = await stat(slugPath);
			if (!slugInfo.isDirectory()) continue;

			let count = 0;
			if (category === "company-templates") {
				count = await convertCompanyTemplate(slugPath);
			} else if (
				category === "claude-configs" ||
				category === "mcp-bundles" ||
				category === "workflow-recipes"
			) {
				count = await wrapAsSkill(slugPath, category);
			}

			if (count > 0) {
				console.log(`  ${slug} — ${count} file(s) generated`);
				totalGenerated += count;
			}
		}
	}

	console.log(`\nDone. Generated ${totalGenerated} Paperclip-compatible files.`);
}

export { convertAll, convertCompanyTemplate, wrapAsSkill };

// Run directly
const isDirectRun = process.argv[1]?.endsWith("convert-to-paperclip.ts");
if (isDirectRun) {
	convertAll().catch((err) => {
		console.error("Converter failed:", err);
		process.exit(1);
	});
}
