import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { getFeaturedProducts } from "@/lib/products";
import type { Product } from "@/types/product";

function FeaturedCard({ product }: { product: Product }) {
	return (
		<Link
			href={`/product/${product.slug}`}
			className="group rounded-xl border border-white/5 bg-card p-6 transition-colors hover:border-emerald-400/20"
		>
			<div className="flex items-start justify-between gap-4">
				<div className="min-w-0 flex-1">
					<div className="flex items-center gap-2">
						<Badge variant="secondary" className="shrink-0">
							{product.category
								.split("-")
								.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
								.join(" ")}
						</Badge>
						{product.isNew && (
							<Badge className="shrink-0 bg-emerald-400/10 text-emerald-400">
								New
							</Badge>
						)}
					</div>
					<h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground group-hover:text-emerald-400 transition-colors">
						{product.name}
					</h3>
					<p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-2">
						{product.tagline}
					</p>
				</div>
			</div>
			<div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
				<span className="font-semibold text-foreground">
					{product.price === 0 ? "Free" : `$${product.price}`}
				</span>
				{product.agentCount && <span>{product.agentCount} agents</span>}
				<span>{product.setupTime} setup</span>
			</div>
		</Link>
	);
}

export function FeaturedBundles() {
	const featured = getFeaturedProducts();

	return (
		<section className="py-24 md:py-32">
			<Container>
				<div className="mb-10">
					<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
						Staff Picks
					</h2>
					<p className="mt-2 text-muted-foreground">
						Hand-picked products our team actually uses
					</p>
				</div>

				<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
					{featured.map((product, index) => (
						<div
							key={product.slug}
							className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both"
							style={{ animationDelay: `${index * 100}ms` }}
						>
							<FeaturedCard product={product} />
						</div>
					))}
				</div>
			</Container>
		</section>
	);
}
