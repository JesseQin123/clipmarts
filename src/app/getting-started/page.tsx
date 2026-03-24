import { ArrowRight, Download, Terminal, Upload } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = {
	title: "Getting Started — Import ClipMarts Products into Paperclip",
	description:
		"Step-by-step guide to download, extract, and import ClipMarts company templates, agent skills, and more into Paperclip with one command.",
	alternates: {
		canonical: "https://clipmarts.com/getting-started",
	},
};

function Code({ children }: { children: string }) {
	return (
		<pre className="mt-3 overflow-x-auto rounded-lg border border-zinc-100 bg-zinc-50 p-4 dark:border-white/5 dark:bg-zinc-900/50">
			<code className="font-mono text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
				{children}
			</code>
		</pre>
	);
}

function StepCard({
	icon: Icon,
	number,
	title,
	children,
}: {
	icon: React.ComponentType<{ className?: string }>;
	number: string;
	title: string;
	children: React.ReactNode;
}) {
	return (
		<div className="rounded-xl border border-border p-6">
			<div className="flex items-center gap-3">
				<div className="flex size-10 items-center justify-center rounded-full bg-emerald-400/10">
					<Icon className="size-5 text-emerald-400" />
				</div>
				<div>
					<span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
						Step {number}
					</span>
					<h3 className="text-lg font-semibold tracking-tight">{title}</h3>
				</div>
			</div>
			<div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
				{children}
			</div>
		</div>
	);
}

function CategorySection({
	title,
	description,
	importCommand,
	example,
}: {
	title: string;
	description: string;
	importCommand: string;
	example: string;
}) {
	return (
		<div className="rounded-xl border border-border p-6">
			<h3 className="text-base font-semibold">{title}</h3>
			<p className="mt-1 text-sm text-muted-foreground">{description}</p>
			<Code>{`# Example: ${example}\n${importCommand}`}</Code>
		</div>
	);
}

export default function GettingStartedPage() {
	return (
		<Container className="py-16 md:py-24">
			<div className="mx-auto max-w-3xl">
				<h1 className="text-3xl font-bold tracking-tight md:text-4xl">
					Getting Started
				</h1>
				<p className="mt-4 text-lg text-muted-foreground">
					Every ClipMarts product is one command away from running in Paperclip.
					Download, extract, import — done.
				</p>

				{/* Prerequisites */}
				<div className="mt-10 rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/20">
					<h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
						Prerequisites
					</h2>
					<ul className="mt-3 space-y-2 text-sm text-emerald-700 dark:text-emerald-400">
						<li>
							<strong>Paperclip</strong> running locally or on a
							server —{" "}
							<code className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-xs dark:bg-emerald-900/40">
								npx paperclipai onboard --yes
							</code>
						</li>
						<li>
							<strong>Node.js 18+</strong> for the Paperclip CLI
						</li>
					</ul>
				</div>

				{/* Main Steps */}
				<div className="mt-12 space-y-6">
					<h2 className="text-xl font-semibold tracking-tight">
						Quick Start (Company Templates)
					</h2>

					<StepCard icon={Download} number="1" title="Download and extract">
						<p>
							After purchasing, download the ZIP file and extract it:
						</p>
						<Code>{"unzip sales-pipeline-hq.zip"}</Code>
						<p>
							Inside you&apos;ll find the original ClipMarts files plus a{" "}
							<code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">
								paperclip/
							</code>{" "}
							folder ready for import.
						</p>
					</StepCard>

					<StepCard icon={Upload} number="2" title="Import into Paperclip">
						<p>One command creates the company with all agents and org hierarchy:</p>
						<Code>
							{"npx paperclipai company import \\\n  --from ./sales-pipeline-hq/paperclip/ \\\n  --target new"}
						</Code>
						<p>
							This creates the company, all agents, and their reporting
							relationships. You&apos;ll see the full org chart in your Paperclip
							dashboard immediately.
						</p>
					</StepCard>

					<StepCard icon={Terminal} number="3" title="Configure and run">
						<p>
							Open Paperclip and configure each agent&apos;s LLM adapter (Claude,
							GPT, etc.). Then assign a task to the CEO agent:
						</p>
						<Code>
							{"# In the Paperclip dashboard:\n# 1. Click each agent → Settings → Adapter → Claude Local\n# 2. Set model to claude-sonnet-4-6\n# 3. Enable Heartbeat\n# 4. Create an issue and assign to the CEO\n# 5. Click \"Wake\" on the CEO — agents start working"}
						</Code>
					</StepCard>
				</div>

				{/* Category Guide */}
				<div className="mt-16 space-y-6">
					<h2 className="text-xl font-semibold tracking-tight">
						Import by Product Category
					</h2>
					<p className="text-sm text-muted-foreground">
						Every product type has a Paperclip-compatible format included in
						the ZIP. Here&apos;s the import command for each:
					</p>

					<CategorySection
						title="Company Templates"
						description="Full AI companies with org charts, agents, and workflows."
						example="sales-pipeline-hq"
						importCommand="npx paperclipai company import --from ./sales-pipeline-hq/paperclip/ --target new"
					/>

					<CategorySection
						title="Agent Skills"
						description="Individual skills that agents can use. Already in native Paperclip format."
						example="account-strategist"
						importCommand="npx paperclipai skill import --from ./account-strategist/"
					/>

					<CategorySection
						title="CLAUDE.md Configs"
						description="Claude Code configurations, wrapped as importable skills."
						example="content-creator-config"
						importCommand="npx paperclipai skill import --from ./content-creator-config/"
					/>

					<CategorySection
						title="MCP Bundles"
						description="Pre-configured MCP server bundles, wrapped as importable skills."
						example="marketing-mcp-bundle"
						importCommand="npx paperclipai skill import --from ./marketing-mcp-bundle/"
					/>

					<CategorySection
						title="Workflow Recipes"
						description="Multi-stage automation workflows, wrapped as importable skills."
						example="bug-to-deploy"
						importCommand="npx paperclipai skill import --from ./bug-to-deploy/"
					/>
				</div>

				{/* Tips */}
				<div className="mt-16 space-y-4">
					<h2 className="text-xl font-semibold tracking-tight">Tips</h2>
					<ul className="space-y-3 text-sm text-muted-foreground">
						<li className="flex gap-2">
							<ArrowRight className="mt-0.5 size-4 shrink-0 text-emerald-400" />
							<span>
								<strong>Dry run first</strong> — Add{" "}
								<code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs dark:bg-zinc-800">
									--dry-run
								</code>{" "}
								to preview what will be created before importing.
							</span>
						</li>
						<li className="flex gap-2">
							<ArrowRight className="mt-0.5 size-4 shrink-0 text-emerald-400" />
							<span>
								<strong>Import into existing company</strong> — Use{" "}
								<code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs dark:bg-zinc-800">
									--target existing --company-id YOUR_ID
								</code>{" "}
								to add agents to a company you already have.
							</span>
						</li>
						<li className="flex gap-2">
							<ArrowRight className="mt-0.5 size-4 shrink-0 text-emerald-400" />
							<span>
								<strong>API import</strong> — You can also import via the Paperclip
								REST API at{" "}
								<code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-xs dark:bg-zinc-800">
									POST /api/companies/import
								</code>{" "}
								with inline file contents.
							</span>
						</li>
						<li className="flex gap-2">
							<ArrowRight className="mt-0.5 size-4 shrink-0 text-emerald-400" />
							<span>
								<strong>Claude Code users</strong> — Each product also includes
								original files (SKILL.md, CLAUDE.md, etc.) you can use directly
								without Paperclip.
							</span>
						</li>
					</ul>
				</div>

				{/* CTA */}
				<div className="mt-16 text-center">
					<Link
						href="/browse"
						className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300"
					>
						Browse Products
						<ArrowRight className="size-4" />
					</Link>
				</div>
			</div>
		</Container>
	);
}
