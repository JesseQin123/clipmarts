import { categories } from "@/data/categories";
import {
	featuredSlugs,
	highlightedSlugs,
	newSlugs,
	trendingSlugs,
} from "@/data/featured";
import { products } from "@/data/products";
import type { CategorySlug, Product } from "@/types/product";

export function getProducts(): Product[] {
	return products;
}

export function getProductBySlug(slug: string): Product | undefined {
	return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
	return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
	return featuredSlugs
		.map((slug) => products.find((p) => p.slug === slug))
		.filter((p): p is Product => p !== undefined);
}

export function getNewProducts(): Product[] {
	return newSlugs
		.map((slug) => products.find((p) => p.slug === slug))
		.filter((p): p is Product => p !== undefined);
}

export function getAllSlugs(): string[] {
	return products.map((p) => p.slug);
}

export function getCategoriesWithCounts() {
	return categories.map((cat) => ({
		...cat,
		productCount: products.filter((p) => p.category === cat.slug).length,
	}));
}
