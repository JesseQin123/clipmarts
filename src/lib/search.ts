import type { FilterState, Product } from "@/types/product";

function matchesQuery(product: Product, query: string): boolean {
	if (!query) return true;

	const q = query.toLowerCase();
	return (
		product.name.toLowerCase().includes(q) ||
		product.tagline.toLowerCase().includes(q) ||
		product.tags.some((tag) => tag.toLowerCase().includes(q))
	);
}

function matchesPriceRange(
	product: Product,
	range: FilterState["priceRange"],
): boolean {
	switch (range) {
		case "all":
			return true;
		case "free":
			return product.price === 0;
		case "under-20":
			return product.price > 0 && product.price < 20;
		case "20-50":
			return product.price >= 20 && product.price <= 50;
		case "50-plus":
			return product.price > 50;
	}
}

function sortProducts(
	products: Product[],
	sort: FilterState["sort"],
): Product[] {
	const sorted = [...products];

	switch (sort) {
		case "popular":
			return sorted.sort((a, b) => {
				const priorityDiff = (b.salesPriority ?? 0) - (a.salesPriority ?? 0);
				if (priorityDiff !== 0) return priorityDiff;
				if (a.featured !== b.featured) return a.featured ? -1 : 1;
				if ((b.downloads ?? 0) !== (a.downloads ?? 0)) {
					return (b.downloads ?? 0) - (a.downloads ?? 0);
				}
				return a.name.localeCompare(b.name);
			});
		case "price-low":
			return sorted.sort((a, b) => a.price - b.price);
		case "price-high":
			return sorted.sort((a, b) => b.price - a.price);
		case "newest":
			return sorted.sort(
				(a, b) =>
					new Date(b.createdAt ?? 0).getTime() -
					new Date(a.createdAt ?? 0).getTime(),
			);
		case "most-downloaded":
			return sorted.sort((a, b) => (b.downloads ?? 0) - (a.downloads ?? 0));
	}
}

export function filterProducts(
	products: Product[],
	filters: FilterState,
): Product[] {
	let result = products;

	if (filters.query) {
		result = result.filter((p) => matchesQuery(p, filters.query));
	}

	if (filters.category !== "all") {
		result = result.filter((p) => p.category === filters.category);
	}

	if (filters.priceRange !== "all") {
		result = result.filter((p) => matchesPriceRange(p, filters.priceRange));
	}

	if (filters.industry !== "all") {
		result = result.filter((p) => p.industry === filters.industry);
	}

	if (filters.difficulty !== "all") {
		result = result.filter((p) => p.difficulty === filters.difficulty);
	}

	return sortProducts(result, filters.sort);
}
