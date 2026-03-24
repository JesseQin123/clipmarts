import { CheckCircle2, Clock, Users } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { getFeaturedProducts } from "@/lib/products";
import type { Product } from "@/types/product";

function FeaturedCard({ product }: { product: Product }) {
	return (
		<Link
			href={`/product/${product.slug}`}
			className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-all hover:border-emerald-300 dark:hover:border-emerald-400/30 active:scale-[0.99]"
		>
			<div className="flex items-start justify-between gap-3">
				<div className="flex items-center gap-2">
					<Badge variant="secondary" className="shrink-0 text-xs">
						{product.category
							.split("-")
							.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
							.join(" ")}
					</Badge>
					{product.isNew && (
						<Badge className="shrink-0 border-emerald-200 dark:border-emerald-400/30 bg-emerald-50 dark:bg-emerald-400/10 text-emerald-600 dark:text-emerald-400">
							New
						</Badge>
					)}
				</div>
				<span className="shrink-0 text-lg font-bold text-emerald-600 dark:text-emerald-400">
					{product.price === 0 ? "Free" : `$${product.price}`}
				</span>
			</div>

			<h3 className="mt-3 text-lg font-semibold tracking-tight transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
				{product.name}
			</h3>
			<p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
				{product.tagline}
			</p>

			{/* whyBuy one-liner */}
			{product.whyBuy && (
				<p className="mt-2 line-clamp-2 text-xs italic leading-relaxed text-muted-foreground/70">
					{product.whyBuy}
				</p>
			)}

			{/* Outcome bullets */}
			{product.outcomes && product.outcomes.length > 0 && (
				<ul className="mt-3 space-y-1">
					{product.outcomes.slice(0, 3).map((outcome) => (
						<li
							key={outcome}
							className="flex items-center gap-1.5 text-xs text-muted-foreground"
						>
							<CheckCircle2
								className="size-3 shrink-0 text-emerald-500 dark:text-emerald-400"
								strokeWidth={2}
							/>
							<span className="first-letter:uppercase">{outcome}</span>
						</li>
					))}
				</ul>
			)}

			<div
				className="mt-auto flex items-center gap-4 border-t border-zinc-100 dark:border-white/5 pt-4 text-xs text-muted-foreground"
				style={{ marginTop: "16px" }}
			>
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

				{/* Mini agent-count dots */}
				{product.agentCount != null && product.agentCount > 0 && (
					<span className="ml-auto flex items-center gap-0.5">
						{Array.from({ length: Math.min(product.agentCount, 8) }).map(
							(_, i) => (
								<span
									key={i}
									className="h-1.5 w-1.5 rounded-full bg-emerald-400 dark:bg-emerald-500"
								/>
							),
						)}
						{product.agentCount > 8 && (
							<span className="ml-0.5 text-[10px] text-emerald-600 dark:text-emerald-400">
								+{product.agentCount - 8}
							</span>
						)}
					</span>
				)}
			</div>
		</Link>
	);
}

export function FeaturedBundles() {
	const featured = getFeaturedProducts();

	return (
		<section className="py-16 md:py-24">
			<Container>
				<div className="mb-8">
					<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
						Best-selling packages to deploy first
					</h2>
					<p className="mt-2 text-muted-foreground">
						These are the products most likely to make sense on first purchase.
					</p>
				</div>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					{featured.map((product) => (
						<FeaturedCard key={product.slug} product={product} />
					))}
				</div>
			</Container>
		</section>
	);
}
