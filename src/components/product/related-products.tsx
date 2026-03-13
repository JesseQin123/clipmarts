import Link from "next/link";
import { PriceTag } from "@/components/shared/price-tag";
import { Badge } from "@/components/ui/badge";
import { getProductsByCategory } from "@/lib/products";
import type { Product } from "@/types/product";

const categoryLabels: Record<string, string> = {
	"company-templates": "Company Template",
	"agent-skills": "Agent Skill",
	"claude-configs": "CLAUDE.md Config",
	"mcp-bundles": "MCP Bundle",
	"workflow-recipes": "Workflow Recipe",
};

function RelatedProducts({ product }: { product: Product }) {
	const related = getProductsByCategory(product.category)
		.filter((p) => p.slug !== product.slug)
		.sort((a, b) => {
			const sameIndustryDiff =
				Number(b.industry === product.industry) -
				Number(a.industry === product.industry);
			if (sameIndustryDiff !== 0) return sameIndustryDiff;
			const priorityDiff = (b.salesPriority ?? 0) - (a.salesPriority ?? 0);
			if (priorityDiff !== 0) return priorityDiff;
			return a.name.localeCompare(b.name);
		})
		.slice(0, 4);

	if (related.length === 0) return null;

	return (
		<div className="mt-16">
			<h2 className="text-2xl font-semibold tracking-tight">
				Related Products
			</h2>
			<div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
				{related.map((p) => (
					<Link
						key={p.slug}
						href={`/product/${p.slug}`}
						className="group rounded-lg border border-zinc-200 dark:border-white/10 bg-card p-5 transition-all hover:border-emerald-200 dark:hover:border-emerald-400/30 active:scale-[0.99]"
					>
						<div className="flex items-start justify-between">
							<Badge variant="secondary" className="text-xs">
								{categoryLabels[p.category] ?? p.category}
							</Badge>
							<PriceTag price={p.price} />
						</div>
						<h3 className="mt-3 font-semibold transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
							{p.name}
						</h3>
						<p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
							{p.tagline}
						</p>
					</Link>
				))}
			</div>
		</div>
	);
}

export { RelatedProducts };
