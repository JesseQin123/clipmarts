import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Product } from "@/types/product";

function getQuickStart(product: Product): string[] {
	switch (product.category) {
		case "company-templates":
			return [
				`# Download and extract the template`,
				`unzip ${product.slug}.zip`,
				`cd ${product.slug}`,
				``,
				`# Deploy to Paperclip`,
				`paperclip deploy company.yaml`,
			];
		case "agent-skills":
			return [
				`# Copy the skill into your project`,
				`cp ${product.slug}/SKILL.md .claude/skills/${product.slug}.md`,
				``,
				`# Verify it loads`,
				`claude /skill ${product.slug}`,
			];
		case "claude-configs":
			return [
				`# Copy the config to your project root`,
				`cp ${product.slug}/CLAUDE.md ./CLAUDE.md`,
				``,
				`# Start a new session to load it`,
				`claude`,
			];
		case "mcp-bundles":
			return [
				`# Copy MCP server configs`,
				`cp -r ${product.slug}/servers/ .mcp/`,
				``,
				`# Install server dependencies`,
				`cd .mcp && bun install`,
				``,
				`# Start servers`,
				`bun run mcp:start`,
			];
		case "workflow-recipes":
			return [
				`# Copy workflow files`,
				`cp -r ${product.slug}/ .claude/workflows/`,
				``,
				`# Run the workflow`,
				`claude /workflow ${product.slug}`,
			];
	}
}

function CodeBlock({ lines }: { lines: string[] }) {
	return (
		<div className="mt-4 rounded-lg border border-zinc-100 dark:border-white/5 bg-zinc-50 dark:bg-zinc-900/50 p-4">
			<pre className="overflow-x-auto">
				<code className="font-mono text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
					{lines.join("\n")}
				</code>
			</pre>
		</div>
	);
}

function InstallInstructions({ product }: { product: Product }) {
	const quickStart = getQuickStart(product);

	return (
		<div className="mt-10">
			<h2 className="text-xl font-semibold tracking-tight">
				Installation Guide
			</h2>
			<Tabs defaultValue="quick-start" className="mt-4">
				<TabsList>
					<TabsTrigger value="quick-start">Quick Start</TabsTrigger>
					<TabsTrigger value="manual">Manual</TabsTrigger>
					<TabsTrigger value="customization">Customization</TabsTrigger>
				</TabsList>

				<TabsContent value="quick-start">
					<p className="text-sm text-muted-foreground">
						Get up and running in under 5 minutes.
					</p>
					<CodeBlock lines={quickStart} />
				</TabsContent>

				<TabsContent value="manual">
					<p className="text-sm text-muted-foreground">
						Step-by-step walkthrough for manual setup.
					</p>
					<CodeBlock
						lines={[
							"# 1. Download the product archive",
							`#    Visit your purchase confirmation email for the link`,
							"",
							"# 2. Extract to your project",
							`unzip ${product.slug}.zip -d ./`,
							"",
							"# 3. Review the README",
							`cat ${product.slug}/README.md`,
							"",
							"# 4. Follow the setup steps in the README",
							"#    Each product includes specific configuration notes",
						]}
					/>
				</TabsContent>

				<TabsContent value="customization">
					<p className="text-sm text-muted-foreground">
						Adapt the configs to your specific needs.
					</p>
					<CodeBlock
						lines={[
							"# All config files are plain text (YAML, Markdown, JSON)",
							"# Open any file in your editor and modify as needed",
							"",
							"# Common customizations:",
							"#   - Edit agent roles and responsibilities",
							"#   - Adjust workflow triggers and schedules",
							"#   - Add or remove skills per agent",
							"#   - Change naming conventions and style rules",
							"",
							"# Tip: Start with the defaults, then iterate",
						]}
					/>
				</TabsContent>
			</Tabs>
		</div>
	);
}

export { InstallInstructions };
