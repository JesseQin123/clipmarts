import { ProductCard } from "@/components/browse/product-card";
import type { Product } from "@/types/product";

interface ProductGridProps {
	products: Product[];
}

function ProductGrid({ products }: ProductGridProps) {
	if (products.length === 0) {
		return (
			<div className="flex flex-col items-center justify-center rounded-xl border border-zinc-100 dark:border-white/5 bg-card px-6 py-16 text-center">
				<p className="text-lg font-medium text-foreground">
					No products match your filters
				</p>
				<p className="mt-2 text-sm text-muted-foreground">
					Try adjusting your search or clearing some filters to see more
					results.
				</p>
			</div>
		);
	}

	return (
		<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
			{products.map((product) => (
				<ProductCard key={product.slug} product={product} />
			))}
		</div>
	);
}

export { ProductGrid };
