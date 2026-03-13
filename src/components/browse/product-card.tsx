import { Clock, Signal, Users } from "lucide-react";
import Link from "next/link";
import { PriceTag } from "@/components/shared/price-tag";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

const categoryLabels: Record<Product["category"], string> = {
	"company-templates": "Company Templates",
	"agent-skills": "Agent Skills",
	"claude-configs": "CLAUDE.md Configs",
	"mcp-bundles": "MCP Bundles",
	"workflow-recipes": "Workflow Recipes",
};

interface ProductCardProps {
	product: Product;
}

function ProductCard({ product }: ProductCardProps) {
	return (
		<Link
			href={`/product/${product.slug}`}
			className={cn(
				"group relative block rounded-xl bg-card",
				"border border-zinc-200 dark:border-white/10 hover:border-emerald-200 dark:hover:border-emerald-400/30",
				"transition-all duration-200 overflow-hidden",
				"active:scale-[0.98]",
			)}
		>
			<div className="p-5">
				<div className="flex items-start justify-between gap-2">
					<Badge variant="secondary" className="text-xs">
						{categoryLabels[product.category]}
					</Badge>
					<div className="flex items-center gap-2">
						{(product.salesPriority ?? 0) >= 90 && (
							<Badge className="border-blue-200 bg-blue-50 text-xs text-blue-700 dark:border-blue-400/30 dark:bg-blue-400/10 dark:text-blue-300">
								Bestseller
							</Badge>
						)}
						{product.isNew && (
							<Badge className="border-emerald-200 dark:border-emerald-400/30 bg-emerald-50 dark:bg-emerald-400/10 text-xs text-emerald-600 dark:text-emerald-400">
								New
							</Badge>
						)}
						<PriceTag price={product.price} />
					</div>
				</div>

				<h3 className="mt-3 text-lg font-semibold transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
					{product.name}
				</h3>

				<p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
					{product.tagline}
				</p>

				<div className="mt-4 flex gap-4 border-t border-zinc-100 dark:border-white/5 pt-4 text-xs text-muted-foreground">
					{product.agentCount != null && (
						<span className="flex items-center gap-1.5">
							<Users className="size-4" strokeWidth={1.5} />
							{product.agentCount} agents
						</span>
					)}
					<span className="flex items-center gap-1.5">
						<Clock className="size-4" strokeWidth={1.5} />
						{product.setupTime}
					</span>
					<span className="flex items-center gap-1.5">
						<Signal className="size-4" strokeWidth={1.5} />
						{product.difficulty}
					</span>
				</div>
			</div>
		</Link>
	);
}

export { ProductCard };
