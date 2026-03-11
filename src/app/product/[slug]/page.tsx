import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { BuyButton } from "@/components/product/buy-button";
import { InstallInstructions } from "@/components/product/install-instructions";
import { OrgChartPreview } from "@/components/product/org-chart-preview";
import { ProductContents } from "@/components/product/product-contents";
import { ProductHero } from "@/components/product/product-hero";
import { ProductMeta } from "@/components/product/product-meta";
import { ProductPreview } from "@/components/product/product-preview";
import { RelatedProducts } from "@/components/product/related-products";
import { Badge } from "@/components/ui/badge";
import { getAllSlugs, getProductBySlug } from "@/lib/products";

interface PageProps {
	params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
	return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const product = getProductBySlug(slug);
	if (!product) return { title: "Product Not Found" };

	return {
		title: product.name,
		description: product.tagline,
		openGraph: {
			title: `${product.name} | ClipMarts`,
			description: product.tagline,
		},
	};
}

export default async function ProductPage({ params }: PageProps) {
	const { slug } = await params;
	const product = getProductBySlug(slug);
	if (!product) notFound();

	return (
		<Container className="py-12 md:py-16">
			<div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
				{/* Main content */}
				<div>
					<ProductHero product={product} />
					<ProductMeta product={product} />
					<OrgChartPreview product={product} />
					<ProductContents contents={product.contents} />
					<ProductPreview
						code={product.previewCode}
						filename={product.contents[0]}
					/>
					<InstallInstructions product={product} />
				</div>

				{/* Sidebar */}
				<div className="lg:sticky lg:top-24 lg:self-start">
					<div className="rounded-xl border border-white/5 bg-card p-6">
						<BuyButton product={product} />

						<div className="mt-6 space-y-3 border-t border-white/5 pt-6">
							<div className="flex items-center justify-between text-sm">
								<span className="text-muted-foreground">Files included</span>
								<span className="font-medium">{product.contents.length}</span>
							</div>
							<div className="flex items-center justify-between text-sm">
								<span className="text-muted-foreground">Setup time</span>
								<span className="font-medium">{product.setupTime}</span>
							</div>
							<div className="flex items-center justify-between text-sm">
								<span className="text-muted-foreground">Difficulty</span>
								<span className="font-medium capitalize">
									{product.difficulty}
								</span>
							</div>
							{product.tags.length > 0 && (
								<div className="pt-2">
									<p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">
										Tags
									</p>
									<div className="flex flex-wrap gap-1.5">
										{product.tags.map((tag) => (
											<Badge key={tag} variant="secondary" className="text-xs">
												{tag}
											</Badge>
										))}
									</div>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>

			<RelatedProducts product={product} />
		</Container>
	);
}
