import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { parse as parseYaml } from "yaml";

export interface TemplateExpectedArtifact {
	slug: string;
	type: "markdown" | "json" | "image" | "video" | "other";
	required: boolean;
	path?: string;
	description?: string;
}

export interface TemplateStarterTask {
	path: string;
	title?: string;
	expectedArtifacts: string[];
}

export interface TemplateHarnessContract {
	schemaVersion: 1;
	slug: string;
	linearIssue: string;
	paperclipPackage: string;
	websitePath: string;
	demo: {
		title: string;
		input: string;
		starterProject: string;
		starterTasks: TemplateStarterTask[];
	};
	expectedArtifacts: TemplateExpectedArtifact[];
	proof: {
		manifest: string;
		rawRunDirectory: string;
	};
	video: {
		tool: "hyperframes";
		landscape: string;
		vertical?: string;
		storyboard?: string;
	};
	review?: {
		gate: string;
	};
}

export interface ProofManifest {
	schemaVersion: 1;
	runId: string;
	templateSlug: string;
	status: string;
	verificationLevels: string[];
	input: {
		title: string;
		path: string;
		summary: string;
	};
	tasksRun: Array<{
		slug: string;
		path: string;
		status: string;
		expectedArtifacts: string[];
	}>;
	artifacts: Array<{
		slug: string;
		type: string;
		path?: string;
		status: string;
		description?: string;
	}>;
	screenshots: Array<{
		label: string;
		path: string;
		status: string;
	}>;
	hyperframesVideoPaths: {
		landscape?: string;
		vertical?: string;
	};
	reviewerNotes: string[];
}

interface PaperclipPackageConfig {
	company?: {
		slug?: string;
		name?: string;
		description?: string;
	};
	org?: {
		agents?: Array<{
			slug: string;
			title: string;
			reportsTo?: string | null;
		}>;
	};
	projects?: Array<{
		slug: string;
		name: string;
		path: string;
	}>;
	tasks?: Array<{
		slug: string;
		title: string;
		path: string;
		project: string;
	}>;
}

export interface TemplateDetailModel {
	harness: TemplateHarnessContract;
	proof: ProofManifest | null;
	paths: {
		templateRoot: string;
		packageRoot: string;
		demoInput: string;
		starterProject: string;
	};
	paperclip: {
		companyName: string;
		companySlug: string;
		agents: Array<{
			slug: string;
			title: string;
			reportsTo?: string | null;
		}>;
		projects: Array<{
			slug: string;
			name: string;
			path: string;
		}>;
		tasks: Array<{
			slug: string;
			title: string;
			path: string;
			project: string;
		}>;
	};
}

const COMPANY_TEMPLATE_ROOT = join(process.cwd(), "products", "company-templates");

function resolveRepoPath(path: string) {
	return join(process.cwd(), path);
}

async function readText(path: string) {
	try {
		return await readFile(path, "utf-8");
	} catch {
		return null;
	}
}

async function readYaml<T>(path: string): Promise<T | null> {
	const raw = await readText(path);
	if (!raw) {
		return null;
	}

	return parseYaml(raw) as T;
}

async function readJson<T>(path: string): Promise<T | null> {
	const raw = await readText(path);
	if (!raw) {
		return null;
	}

	return JSON.parse(raw) as T;
}

export async function getTemplateHarness(
	slug: string,
): Promise<TemplateHarnessContract | null> {
	const harnessPath = join(COMPANY_TEMPLATE_ROOT, slug, "harness.yaml");
	const harness = await readYaml<TemplateHarnessContract>(harnessPath);
	if (!harness) {
		return null;
	}

	return harness;
}

export async function getTemplateDetailModel(
	slug: string,
): Promise<TemplateDetailModel | null> {
	const harness = await getTemplateHarness(slug);
	if (!harness) {
		return null;
	}

	const templateRoot = join("products", "company-templates", slug);
	const packageRoot = harness.paperclipPackage;
	const packageConfigPath = resolveRepoPath(
		join(harness.paperclipPackage, ".paperclip.yaml"),
	);
	const packageConfig =
		(await readYaml<PaperclipPackageConfig>(packageConfigPath)) ?? {};
	const manifestPath = resolveRepoPath(harness.proof.manifest);
	const proof = existsSync(dirname(manifestPath))
		? await readJson<ProofManifest>(manifestPath)
		: null;

	return {
		harness,
		proof,
		paths: {
			templateRoot,
			packageRoot,
			demoInput: join(templateRoot, harness.demo.input),
			starterProject: join(packageRoot, harness.demo.starterProject),
		},
		paperclip: {
			companyName: packageConfig.company?.name ?? harness.slug,
			companySlug: packageConfig.company?.slug ?? harness.slug,
			agents: packageConfig.org?.agents ?? [],
			projects: packageConfig.projects ?? [],
			tasks: packageConfig.tasks ?? [],
		},
	};
}
