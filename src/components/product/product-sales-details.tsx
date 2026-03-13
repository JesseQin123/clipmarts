import type { Product } from "@/types/product";

function SalesList({
	title,
	items,
}: {
	title: string;
	items?: string[];
}) {
	if (!items || items.length === 0) return null;

	return (
		<div className="rounded-xl border border-zinc-100 dark:border-white/5 bg-card p-5">
			<h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
				{title}
			</h3>
			<ul className="mt-3 space-y-2">
				{items.map((item) => (
					<li key={item} className="text-sm leading-relaxed text-foreground">
						{item}
					</li>
				))}
			</ul>
		</div>
	);
}

function ProductSalesDetails({ product }: { product: Product }) {
	const hasSalesCopy =
		product.idealFor?.length ||
		product.outcomes?.length ||
		product.deliverables?.length ||
		product.whyBuy;

	if (!hasSalesCopy) return null;

	return (
		<section className="mt-10">
			<h2 className="text-xl font-semibold tracking-tight">
				Why This Product Sells
			</h2>
			{product.whyBuy && (
				<p className="mt-3 max-w-[70ch] leading-relaxed text-muted-foreground">
					{product.whyBuy}
				</p>
			)}
			<div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
				<SalesList title="Best For" items={product.idealFor} />
				<SalesList title="Outcomes" items={product.outcomes} />
				<SalesList title="Included" items={product.deliverables} />
			</div>
		</section>
	);
}

export { ProductSalesDetails };
