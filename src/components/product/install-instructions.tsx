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
				`# Deploy to Solo Unicorn Platform`,
				`solo-unicorn deploy company.yaml`,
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

function getPlatformInstall(product: Product): string[] {
	switch (product.category) {
		case "company-templates":
			return [
				`# Import template directly into Solo Unicorn Platform`,
				`solo-unicorn template import clipmarts:${product.slug}`,
				``,
				`# Or via the Platform dashboard:`,
				`# Company Settings → Templates → Import from ClipMarts`,
				`# Paste: clipmarts:${product.slug}`,
			];
		case "agent-skills":
			return [
				`# Import skill into your Platform company`,
				`solo-unicorn skill import clipmarts:${product.slug}`,
				``,
				`# Or via the Platform dashboard:`,
				`# Skills → Import Skill → Source: ClipMarts`,
				`# Paste: clipmarts:${product.slug}`,
				``,
				`# Then assign to an agent:`,
				`# Agents → [agent name] → Skills → Add "${product.name}"`,
			];
		case "claude-configs":
			return [
				`# Import as a skill into Solo Unicorn Platform`,
				`solo-unicorn skill import clipmarts:${product.slug}`,
				``,
				`# The CLAUDE.md config will be loaded as a skill`,
				`# that agents can reference during execution`,
			];
		case "mcp-bundles":
			return [
				`# MCP bundles extend agent capabilities in Platform`,
				`solo-unicorn plugin install clipmarts:${product.slug}`,
				``,
				`# Or manually add to your Platform server config:`,
				`# Plugins → Install → Source: ClipMarts`,
			];
		case "workflow-recipes":
			return [
				`# Import workflow as a company skill`,
				`solo-unicorn skill import clipmarts:${product.slug}`,
				``,
				`# Assign to the agent that should execute this workflow`,
				`# Agents → [agent name] → Skills → Add "${product.name}"`,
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
	const platformInstall = getPlatformInstall(product);
	const isPlatformCompatible = product.compatibility.includes("paperclip");

	return (
		<div className="mt-10">
			<h2 className="text-xl font-semibold tracking-tight">
				Installation Guide
			</h2>
			<Tabs defaultValue={isPlatformCompatible ? "platform" : "quick-start"} className="mt-4">
				<TabsList>
					{isPlatformCompatible && (
						<TabsTrigger value="platform">Solo Unicorn Platform</TabsTrigger>
					)}
					<TabsTrigger value="quick-start">Claude Code</TabsTrigger>
					<TabsTrigger value="manual">Manual</TabsTrigger>
					<TabsTrigger value="customization">Customization</TabsTrigger>
				</TabsList>

				{isPlatformCompatible && (
					<TabsContent value="platform">
						<p className="text-sm text-muted-foreground">
							Import directly into your Solo Unicorn Platform instance.
						</p>
						<CodeBlock lines={platformInstall} />
					</TabsContent>
				)}

				<TabsContent value="quick-start">
					<p className="text-sm text-muted-foreground">
						Install into Claude Code in under 5 minutes.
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
