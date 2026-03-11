import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/browse/product-card";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/lib/products";
import {
	generateBreadcrumbSchema,
	generateCollectionPageSchema,
} from "@/lib/schema";

export function generateStaticParams() {
	return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const category = getCategoryBySlug(slug);

	if (!category) {
		return { title: "Category Not Found" };
	}

	return {
		title: category.name,
		description: `${category.tagline}. ${category.description}`,
		alternates: {
			canonical: `https://clipmarts.com/category/${slug}`,
		},
	};
}

export default async function CategoryPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const category = getCategoryBySlug(slug);

	if (!category) {
		notFound();
	}

	const products = getProductsByCategory(category.slug);

	const breadcrumbItems = [
		{ name: "Home", url: "https://clipmarts.com" },
		{ name: "Categories", url: "https://clipmarts.com/browse" },
		{ name: category.name },
	];

	return (
		<Container className="py-12 md:py-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(
						generateCollectionPageSchema(category, products),
					),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)),
				}}
			/>
			<Breadcrumbs
				items={[
					{ label: "Home", href: "/" },
					{ label: "Categories", href: "/browse" },
					{ label: category.name },
				]}
			/>

			<h1 className="mt-4 text-3xl font-bold tracking-tighter md:text-4xl">
				{category.name}
			</h1>

			<p className="mt-2 text-lg text-muted-foreground">{category.tagline}</p>

			<p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground">
				{category.description}
			</p>

			<Badge variant="secondary" className="mt-4">
				{products.length} {products.length === 1 ? "product" : "products"}
			</Badge>

			{products.length === 0 ? (
				<div className="mt-10 rounded-xl border border-zinc-200 dark:border-white/10 bg-card p-12 text-center">
					<p className="text-lg font-medium text-muted-foreground">
						No products in this category yet.
					</p>
					<a
						href="/browse"
						className="mt-3 inline-block text-sm text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
					>
						Browse all products
					</a>
				</div>
			) : (
				<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
					{products.map((product) => (
						<ProductCard key={product.slug} product={product} />
					))}
				</div>
			)}
		</Container>
	);
}
