import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { BeforeAfter } from "@/components/product/before-after";
import { BuyButton } from "@/components/product/buy-button";
import { InstallInstructions } from "@/components/product/install-instructions";
import { OrgChartPreview } from "@/components/product/org-chart-preview";
import { ProductContents } from "@/components/product/product-contents";
import { ProductHero } from "@/components/product/product-hero";
import { ProductMeta } from "@/components/product/product-meta";
import { ProductPreview } from "@/components/product/product-preview";
import { ProductSalesDetails } from "@/components/product/product-sales-details";
import { TemplateHarnessDetails } from "@/components/product/template-harness-details";
import { RelatedProducts } from "@/components/product/related-products";
import { ShareButtons } from "@/components/shared/share-buttons";
import { Badge } from "@/components/ui/badge";
import { getAllSlugs, getProductBySlug } from "@/lib/products";
import { generateBreadcrumbSchema, generateProductSchema } from "@/lib/schema";
import { generateProductMetadata } from "@/lib/seo";
import { getTemplateDetailModel } from "@/lib/template-harness";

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

	return generateProductMetadata(product);
}

export default async function ProductPage({ params }: PageProps) {
	const { slug } = await params;
	const product = getProductBySlug(slug);
	if (!product) notFound();
	const templateDetail = await getTemplateDetailModel(product.slug);

	const categoryName = product.category
		.split("-")
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
		.join(" ");

	const breadcrumbItems = [
		{ name: "Home", url: "https://clipmarts.com" },
		{
			name: categoryName,
			url: `https://clipmarts.com/category/${product.category}`,
		},
		{ name: product.name },
	];

	return (
		<Container className="py-12 md:py-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateProductSchema(product)),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)),
				}}
			/>
			<div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_380px]">
				{/* Main content */}
				<div className="min-w-0">
					<ProductHero product={product} />

					{/* GEO: Self-contained description block for AI citability */}
					{product.description && (
						<section className="mt-8">
							<h2 className="text-xl font-semibold tracking-tight">
								What is {product.name}?
							</h2>
							<p className="mt-3 max-w-[65ch] leading-relaxed text-muted-foreground">
								{product.description}
							</p>
						</section>
					)}

					<ProductMeta product={product} />
					<ProductSalesDetails product={product} />
					<BeforeAfter product={product} />
					<OrgChartPreview product={product} />
					<ProductContents contents={product.contents} />
					<ProductPreview
						code={product.previewCode}
						filename={product.contents[0]}
					/>
					<InstallInstructions product={product} />
					{templateDetail && <TemplateHarnessDetails detail={templateDetail} />}
				</div>

				{/* Sidebar */}
				<div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
					<div className="rounded-xl border border-white/5 bg-card p-6">
						<BuyButton product={product} />

						<div className="mt-4 flex items-center justify-between">
							<span className="text-xs text-muted-foreground">Share</span>
							<ShareButtons
								url={`https://clipmarts.com/product/${product.slug}`}
								title={product.name}
								text={product.tagline}
							/>
						</div>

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
