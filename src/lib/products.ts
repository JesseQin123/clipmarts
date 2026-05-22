import { categories } from "@/data/categories";
import {
	featuredSlugs,
	highlightedSlugs,
	newSlugs,
	trendingSlugs,
} from "@/data/featured";
import { productSalesProfilesBySlug } from "@/data/product-sales";
import { products } from "@/data/products";
import { applyFreeTemplateDownloadMode } from "@/lib/free-template-mode";
import { getPriceTier } from "@/lib/pricing";
import type { CategorySlug, Product } from "@/types/product";

const enrichedProducts: Product[] = products.map((product) => {
	const salesProfile = productSalesProfilesBySlug[product.slug];
	const relaunchProduct = applyFreeTemplateDownloadMode({
		...product,
		...salesProfile,
	});
	return {
		...relaunchProduct,
		priceTier: getPriceTier(relaunchProduct.price).key,
	};
});

export function getProducts(): Product[] {
	return enrichedProducts;
}

export function getProductBySlug(slug: string): Product | undefined {
	return enrichedProducts.find((p) => p.slug === slug);
}

export function getProductsBySlugs(slugs: string[]): Product[] {
	return slugs
		.map((slug) => enrichedProducts.find((product) => product.slug === slug))
		.filter((product): product is Product => product !== undefined);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
	return enrichedProducts.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
	return featuredSlugs
		.map((slug) => enrichedProducts.find((p) => p.slug === slug))
		.filter((p): p is Product => p !== undefined);
}

export function getNewProducts(): Product[] {
	return newSlugs
		.map((slug) => enrichedProducts.find((p) => p.slug === slug))
		.filter((p): p is Product => p !== undefined);
}

export function getAllSlugs(): string[] {
	return enrichedProducts.map((p) => p.slug);
}

export function getCategoriesWithCounts() {
	return categories.map((cat) => ({
		...cat,
		productCount: enrichedProducts.filter((p) => p.category === cat.slug).length,
	}));
}
