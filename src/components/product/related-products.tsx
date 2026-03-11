import Link from "next/link";
import { PriceTag } from "@/components/shared/price-tag";
import { Badge } from "@/components/ui/badge";
import { getProductsByCategory } from "@/lib/products";
import type { Product } from "@/types/product";

function RelatedProducts({ product }: { product: Product }) {
	const related = getProductsByCategory(product.category)
		.filter((p) => p.slug !== product.slug)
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
						className="group rounded-lg border border-white/5 bg-card p-5 transition-colors hover:border-emerald-400/20"
					>
						<div className="flex items-start justify-between">
							<Badge variant="secondary" className="text-xs">
								{p.category}
							</Badge>
							<PriceTag price={p.price} />
						</div>
						<h3 className="mt-3 font-semibold transition-colors group-hover:text-emerald-400">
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
