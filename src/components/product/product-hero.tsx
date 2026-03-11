import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { getCategoryBySlug } from "@/data/categories";
import type { Product } from "@/types/product";

interface ProductHeroProps {
	product: Product;
}

function ProductHero({ product }: ProductHeroProps) {
	const category = getCategoryBySlug(product.category);

	const breadcrumbItems = [
		{ label: "Home", href: "/" },
		{
			label: category?.name ?? product.category,
			href: `/browse?category=${product.category}`,
		},
		{ label: product.name },
	];

	return (
		<div>
			<Breadcrumbs items={breadcrumbItems} />

			<h1 className="mt-4 text-3xl font-bold leading-none tracking-tighter md:text-5xl">
				{product.name}
			</h1>

			<p className="mt-3 max-w-[65ch] text-lg text-muted-foreground">
				{product.tagline}
			</p>

			<div className="mt-6">
				{product.price === 0 ? (
					<Badge variant="secondary">Free</Badge>
				) : (
					<span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
						${product.price}
					</span>
				)}
			</div>
		</div>
	);
}

export { ProductHero };
