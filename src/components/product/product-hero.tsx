import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { getCategoryBySlug } from "@/data/categories";
import { getPriceTier } from "@/lib/pricing";
import type { Product } from "@/types/product";

interface ProductHeroProps {
	product: Product;
}

function ProductHero({ product }: ProductHeroProps) {
	const category = getCategoryBySlug(product.category);
	const priceTier = getPriceTier(product.price);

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

			{product.idealFor && product.idealFor.length > 0 && (
				<div className="mt-4 flex flex-wrap gap-2">
					{product.idealFor.slice(0, 3).map((label) => (
						<Badge key={label} variant="secondary" className="text-xs">
							{label}
						</Badge>
					))}
				</div>
			)}

			<div className="mt-6 flex flex-wrap items-center gap-3">
				{product.price === 0 ? (
					<Badge variant="secondary">Free</Badge>
				) : (
					<span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
						${product.price}
					</span>
				)}
				<Badge className="border-emerald-200 dark:border-emerald-400/30 bg-emerald-50 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-300">
					{priceTier.label}
				</Badge>
				<span className="text-sm text-muted-foreground">{priceTier.buyer}</span>
			</div>
		</div>
	);
}

export { ProductHero };
