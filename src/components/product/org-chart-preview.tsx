import type { Product } from "@/types/product";

function extractAgentNames(contents: string[]): string[] {
	return contents
		.filter((f) => f.startsWith("agents/") && f.endsWith(".md"))
		.map((f) => {
			const name = f.replace("agents/", "").replace(".md", "");
			return name
				.split("-")
				.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
				.join(" ");
		});
}

function OrgChartPreview({ product }: { product: Product }) {
	if (product.category !== "company-templates") return null;

	const agents = extractAgentNames(product.contents);
	if (agents.length === 0) return null;

	const manager = agents[0];
	const reports = agents.slice(1);

	return (
		<div className="mt-10">
			<h2 className="text-xl font-semibold tracking-tight">
				Organization Chart
			</h2>
			<div className="mt-4 rounded-xl border border-zinc-100 dark:border-white/5 bg-card p-6">
				{/* Manager */}
				<div className="flex justify-center">
					<div className="rounded-lg border border-emerald-200 dark:border-emerald-400/30 bg-emerald-50/50 dark:bg-emerald-400/5 px-5 py-3 text-center">
						<p className="text-sm font-semibold">{manager}</p>
						<p className="text-xs text-muted-foreground">Lead</p>
					</div>
				</div>

				{/* Connector line */}
				<div className="mx-auto h-6 w-px bg-zinc-300 dark:bg-white/10" />

				{/* Horizontal connector */}
				<div
					className="mx-auto h-px bg-zinc-300 dark:bg-white/10"
					style={{ width: "60%" }}
				/>

				{/* Reports grid */}
				<div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
					{reports.map((name) => (
						<div
							key={name}
							className="rounded-lg border border-zinc-100 dark:border-white/5 px-4 py-3 text-center"
						>
							<p className="text-sm font-medium">{name}</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export { OrgChartPreview };
