import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/browse/product-card";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/lib/products";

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
		description: category.description,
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

	return (
		<Container className="py-12 md:py-16">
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

			<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
				{products.map((product) => (
					<ProductCard key={product.slug} product={product} />
				))}
			</div>
		</Container>
	);
}
