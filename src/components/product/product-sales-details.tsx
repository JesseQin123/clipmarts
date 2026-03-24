"use client";

import { Check, Package, Quote, Target, TrendingUp } from "lucide-react";
import type { Product } from "@/types/product";
import { useInView } from "@/hooks/use-in-view";

const columnConfig = [
	{ key: "idealFor" as const, title: "Best For", icon: Target, showCheck: false },
	{ key: "outcomes" as const, title: "Outcomes", icon: TrendingUp, showCheck: true },
	{ key: "deliverables" as const, title: "Included", icon: Package, showCheck: false },
];

function SalesList({
	title,
	icon: Icon,
	items,
	showCheck,
	baseDelay,
	visible,
}: {
	title: string;
	icon: React.ComponentType<{ className?: string }>;
	items?: string[];
	showCheck: boolean;
	baseDelay: number;
	visible: boolean;
}) {
	if (!items || items.length === 0) return null;

	return (
		<div
			className="rounded-xl border border-zinc-100 bg-card p-5 dark:border-white/5"
			style={{
				opacity: visible ? 1 : 0,
				transform: visible ? "translateY(0)" : "translateY(24px)",
				transition: `opacity 0.6s ease-out ${baseDelay}ms, transform 0.6s ease-out ${baseDelay}ms`,
			}}
		>
			<div className="flex items-center gap-2">
				<Icon className="size-4 text-emerald-600 dark:text-emerald-400" />
				<h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
					{title}
				</h3>
			</div>
			<ul className="mt-3 space-y-2">
				{items.map((item, i) => (
					<li
						key={item}
						className="flex items-start gap-2 text-sm leading-relaxed text-foreground"
						style={{
							opacity: visible ? 1 : 0,
							transform: visible ? "translateY(0)" : "translateY(8px)",
							transition: `opacity 0.4s ease-out ${baseDelay + 100 + i * 80}ms, transform 0.4s ease-out ${baseDelay + 100 + i * 80}ms`,
						}}
					>
						{showCheck && (
							<Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
						)}
						<span>{item}</span>
					</li>
				))}
			</ul>
		</div>
	);
}

function ProductSalesDetails({ product }: { product: Product }) {
	const [ref, isInView] = useInView(0.1);

	const hasSalesCopy =
		product.idealFor?.length ||
		product.outcomes?.length ||
		product.deliverables?.length ||
		product.whyBuy;

	if (!hasSalesCopy) return null;

	return (
		<section ref={ref} className="mt-10">
			<h2 className="text-xl font-semibold tracking-tight">
				Why This Product Sells
			</h2>
			{product.whyBuy && (
				<div
					className="mt-3 flex gap-3 rounded-xl border-l-2 border-emerald-400 bg-emerald-50/50 p-4 dark:bg-emerald-400/5"
					style={{
						opacity: isInView ? 1 : 0,
						transition: "opacity 0.5s ease-out",
					}}
				>
					<Quote className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
					<p className="max-w-[70ch] italic leading-relaxed text-muted-foreground">
						{product.whyBuy}
					</p>
				</div>
			)}
			<div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
				{columnConfig.map((col, i) => (
					<SalesList
						key={col.key}
						title={col.title}
						icon={col.icon}
						items={product[col.key]}
						showCheck={col.showCheck}
						baseDelay={i * 100}
						visible={isInView}
					/>
				))}
			</div>
		</section>
	);
}

export { ProductSalesDetails };
