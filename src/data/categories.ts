import type { Category } from "@/types/product";

export const categories: Category[] = [
	{
		slug: "company-templates",
		name: "Company Templates",
		tagline: "Deploy a full AI company in 10 minutes",
		description:
			"Pre-built multi-agent company configurations ready to drop into Paperclip. Each template includes a company manifest, agent definitions, skill assignments, and workflow triggers. Pick a vertical, run one command, and you have a working AI company.",
		icon: "Building2",
	},
	{
		slug: "agent-skills",
		name: "Agent Skills",
		tagline: "Give your agents superpowers",
		description:
			"Individual skill files that teach your agents specific workflows. From test-driven development to deep research, each skill is a focused CLAUDE.md-style instruction set that plugs into any Paperclip agent.",
		icon: "Cpu",
	},
	{
		slug: "claude-configs",
		name: "CLAUDE.md Configs",
		tagline: "Battle-tested conventions, one file",
		description:
			"Production-grade CLAUDE.md configuration files for different workflows and team sizes. Drop one file into your repo and instantly set coding standards, tool preferences, commit conventions, and guard rails.",
		icon: "FileCode",
	},
	{
		slug: "mcp-bundles",
		name: "MCP Bundles",
		tagline: "Connect everything, configure nothing",
		description:
			"Curated bundles of MCP server configurations, pre-wired to work together. Each bundle includes server definitions, auth scaffolding, and a tested docker-compose for local development. Stop copy-pasting JSON; start shipping.",
		icon: "Plug",
	},
	{
		slug: "workflow-recipes",
		name: "Workflow Recipes",
		tagline: "End-to-end automation, zero glue code",
		description:
			"Complete automation recipes that chain agents, skills, and MCP servers into repeatable workflows. Each recipe includes trigger definitions, step-by-step agent orchestration, and output routing.",
		icon: "Workflow",
	},
];

export function getCategoryBySlug(slug: string): Category | undefined {
	return categories.find((c) => c.slug === slug);
}
