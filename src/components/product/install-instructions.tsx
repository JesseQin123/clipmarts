"use client";

import { useInView } from "@/hooks/use-in-view";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Product } from "@/types/product";

function CodeBlock({ lines }: { lines: string[] }) {
	return (
		<div className="mt-3 rounded-lg border border-zinc-100 dark:border-white/5 bg-zinc-50 dark:bg-zinc-900/50 p-4">
			<pre className="overflow-x-auto">
				<code className="font-mono text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
					{lines.join("\n")}
				</code>
			</pre>
		</div>
	);
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
	return (
		<div className="flex gap-4">
			<div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xs font-bold text-white dark:bg-white dark:text-zinc-900">
				{number}
			</div>
			<div className="min-w-0 flex-1">
				<p className="font-medium text-sm">{title}</p>
				<div className="mt-1">{children}</div>
			</div>
		</div>
	);
}

function AnimatedTerminalDemo({ product }: { product: Product }) {
	const [ref, isInView] = useInView(0.2);

	const importCmd =
		product.category === "company-templates"
			? `paperclipai company import --from ./${product.slug}/paperclip/ --target new`
			: `paperclipai skill import --from ./${product.slug}/`;

	const agentCount =
		product.agentCount ??
		product.contents.filter(
			(f) => f.startsWith("agents/") && f.endsWith(".md"),
		).length;
	const workflowCount = product.contents.filter(
		(f) => f.startsWith("workflows/") || f.endsWith("-workflow.md"),
	).length;

	return (
		<div
			ref={ref}
			className="mb-6 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-950 p-4"
		>
			{/* Window chrome */}
			<div className="mb-3 flex items-center gap-3">
				<div className="flex gap-1.5">
					<span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
					<span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
					<span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
				</div>
				<span className="font-mono text-[10px] text-zinc-600">terminal</span>
			</div>

			{/* Command line with typewriter */}
			<div className="font-mono text-[12px] leading-relaxed">
				<div>
					<span className="text-zinc-500">$</span>{" "}
					<span
						className={isInView ? "animate-typewriter" : ""}
						style={{
							display: "inline-block",
							color: "#34d399",
						}}
					>
						{importCmd}
					</span>
				</div>

				{/* Simulated output — fades in after typewriter */}
				<div
					className="mt-2 space-y-1"
					style={{
						opacity: isInView ? 1 : 0,
						transition: "opacity 0.5s ease-out 2.8s",
					}}
				>
					{agentCount > 0 && (
						<div className="text-zinc-500">
							Creating {agentCount} agent{agentCount !== 1 ? "s" : ""}...{" "}
							<span className="text-emerald-400">done</span>
						</div>
					)}
					{workflowCount > 0 && (
						<div className="text-zinc-500">
							Wiring {workflowCount} workflow{workflowCount !== 1 ? "s" : ""}...{" "}
							<span className="text-emerald-400">done</span>
						</div>
					)}
					<div className="text-emerald-400">
						{product.category === "company-templates"
							? "Company deployed successfully."
							: "Skill imported successfully."}
					</div>
				</div>
			</div>
		</div>
	);
}

function PlatformImportGuide({ product }: { product: Product }) {
	if (product.category === "company-templates") {
		return (
			<div className="space-y-6">
				<AnimatedTerminalDemo product={product} />

				<div className="rounded-lg border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/20 px-4 py-3">
					<p className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
						One-click import — deploy a full AI company into Paperclip in under a minute.
					</p>
				</div>

				<h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Option A: CLI (recommended)</h4>
				<div className="space-y-5">
					<Step number={1} title="Download and extract the ZIP">
						<CodeBlock lines={[`unzip ${product.slug}.zip`]} />
					</Step>
					<Step number={2} title="Import the Paperclip-ready company package">
						<CodeBlock lines={[`paperclipai company import --from ./${product.slug}/paperclip/ --target new`]} />
					</Step>
					<Step number={3} title="Done — agents are ready">
						<p className="text-sm text-muted-foreground">Open your Paperclip dashboard to see the org chart, agents, and workflows.</p>
					</Step>
				</div>

				<h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Option B: Dashboard UI</h4>
				<div className="space-y-5">
					<Step number={1} title="Open Paperclip dashboard">
						<p className="text-sm text-muted-foreground">Navigate to <span className="font-mono text-xs">Company Settings → Import</span></p>
					</Step>
					<Step number={2} title='Upload the paperclip/ folder'>
						<p className="text-sm text-muted-foreground">From the extracted ZIP, upload the <span className="font-mono text-xs">{product.slug}/paperclip/</span> directory.</p>
					</Step>
					<Step number={3} title="Review and deploy">
						<p className="text-sm text-muted-foreground">Preview the org chart, then click Deploy. All agents and workflows will be created automatically.</p>
					</Step>
				</div>
			</div>
		);
	}

	// agent-skills, claude-configs, mcp-bundles, workflow-recipes — all have SKILL.md
	const importCmd = `paperclipai skill import --from ./${product.slug}/`;

	return (
		<div className="space-y-6">
			<AnimatedTerminalDemo product={product} />

			<div className="rounded-lg border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/20 px-4 py-3">
				<p className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
					One command to import — then assign to any agent in your company.
				</p>
			</div>

			<h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Option A: CLI (recommended)</h4>
			<div className="space-y-5">
				<Step number={1} title="Download and extract the ZIP">
					<CodeBlock lines={[`unzip ${product.slug}.zip`]} />
				</Step>
				<Step number={2} title="Import the skill">
					<CodeBlock lines={[importCmd]} />
				</Step>
				<Step number={3} title="Assign to an agent">
					<CodeBlock lines={[
						`# Via CLI:`,
						`paperclipai agent update <agent-name> --add-skill ${product.slug}`,
						``,
						`# Or in the dashboard:`,
						`# Agents → [agent name] → Skills → Add "${product.name}"`,
					]} />
				</Step>
			</div>

			<h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Option B: Dashboard UI</h4>
			<div className="space-y-5">
				<Step number={1} title="Open Skills page">
					<p className="text-sm text-muted-foreground">Navigate to <span className="font-mono text-xs">Skills → Import Skill</span></p>
				</Step>
				<Step number={2} title="Upload the product folder">
					<p className="text-sm text-muted-foreground">From the extracted ZIP, upload the <span className="font-mono text-xs">{product.slug}/</span> directory containing SKILL.md.</p>
				</Step>
				<Step number={3} title="Assign to agents">
					<p className="text-sm text-muted-foreground">Go to <span className="font-mono text-xs">Agents → [agent] → Skills</span> and add &quot;{product.name}&quot; from the list.</p>
				</Step>
			</div>
		</div>
	);
}

function ClaudeCodeGuide({ product }: { product: Product }) {
	switch (product.category) {
		case "company-templates":
			return (
				<div className="space-y-5">
					<Step number={1} title="Download and extract">
						<CodeBlock lines={[`unzip ${product.slug}.zip && cd ${product.slug}`]} />
					</Step>
					<Step number={2} title="Review the structure">
						<CodeBlock lines={[`cat README.md`, `ls agents/ workflows/`]} />
					</Step>
					<Step number={3} title="Deploy to Paperclip">
						<CodeBlock lines={[`paperclip deploy company.yaml`]} />
					</Step>
				</div>
			);
		case "agent-skills":
			return (
				<div className="space-y-5">
					<Step number={1} title="Copy the skill file">
						<CodeBlock lines={[`cp ${product.slug}/SKILL.md .claude/skills/${product.slug}.md`]} />
					</Step>
					<Step number={2} title="Use in Claude Code">
						<CodeBlock lines={[`claude /skill ${product.slug}`]} />
					</Step>
				</div>
			);
		case "claude-configs":
			return (
				<div className="space-y-5">
					<Step number={1} title="Copy config to project root">
						<CodeBlock lines={[`cp ${product.slug}/CLAUDE.md ./CLAUDE.md`]} />
					</Step>
					<Step number={2} title="Start Claude Code — config loads automatically">
						<CodeBlock lines={[`claude`]} />
					</Step>
				</div>
			);
		case "mcp-bundles":
			return (
				<div className="space-y-5">
					<Step number={1} title="Copy MCP server configs">
						<CodeBlock lines={[`cp -r ${product.slug}/servers/ .mcp/`]} />
					</Step>
					<Step number={2} title="Install and start">
						<CodeBlock lines={[`cd .mcp && bun install && bun run mcp:start`]} />
					</Step>
				</div>
			);
		case "workflow-recipes":
			return (
				<div className="space-y-5">
					<Step number={1} title="Copy workflow files">
						<CodeBlock lines={[`cp -r ${product.slug}/ .claude/workflows/`]} />
					</Step>
					<Step number={2} title="Run the workflow">
						<CodeBlock lines={[`claude /workflow ${product.slug}`]} />
					</Step>
				</div>
			);
	}
}

function InstallInstructions({ product }: { product: Product }) {
	const isPlatformCompatible = product.compatibility.includes("paperclip");

	return (
		<div className="mt-10">
			<h2 className="text-xl font-semibold tracking-tight">
				Installation Guide
			</h2>
			<Tabs defaultValue={isPlatformCompatible ? "platform" : "claude-code"} className="mt-4">
				<TabsList>
					{isPlatformCompatible && (
						<TabsTrigger value="platform">Paperclip</TabsTrigger>
					)}
					<TabsTrigger value="claude-code">Claude Code</TabsTrigger>
					<TabsTrigger value="manual">Manual</TabsTrigger>
					<TabsTrigger value="customization">Customization</TabsTrigger>
				</TabsList>

				{isPlatformCompatible && (
					<TabsContent value="platform">
						<PlatformImportGuide product={product} />
					</TabsContent>
				)}

				<TabsContent value="claude-code">
					<ClaudeCodeGuide product={product} />
				</TabsContent>

				<TabsContent value="manual">
					<div className="space-y-5">
						<Step number={1} title="Download the product archive">
							<p className="text-sm text-muted-foreground">Check your purchase confirmation email for the download link.</p>
						</Step>
						<Step number={2} title="Extract to your project">
							<CodeBlock lines={[`unzip ${product.slug}.zip -d ./`]} />
						</Step>
						<Step number={3} title="Read the README">
							<CodeBlock lines={[`cat ${product.slug}/README.md`]} />
						</Step>
						<Step number={4} title="Follow the setup steps">
							<p className="text-sm text-muted-foreground">Each product includes specific configuration notes in its README.</p>
						</Step>
					</div>
				</TabsContent>

				<TabsContent value="customization">
					<div className="space-y-5">
						<Step number={1} title="All files are plain text">
							<p className="text-sm text-muted-foreground">YAML, Markdown, and JSON — open in any editor.</p>
						</Step>
						<Step number={2} title="Common customizations">
							<ul className="mt-1 space-y-1 text-sm text-muted-foreground">
								<li>Edit agent roles and responsibilities</li>
								<li>Adjust workflow triggers and schedules</li>
								<li>Add or remove skills per agent</li>
								<li>Change naming conventions and style rules</li>
							</ul>
						</Step>
						<Step number={3} title="Start with defaults, then iterate">
							<p className="text-sm text-muted-foreground">The templates work out of the box. Customize as you learn what your team needs.</p>
						</Step>
					</div>
				</TabsContent>
			</Tabs>
		</div>
	);
}

export { InstallInstructions };
