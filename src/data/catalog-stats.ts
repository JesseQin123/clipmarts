import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const catalogStats = {
	productCount: products.length,
	categoryCount: categories.length,
	industryCount: new Set(
		products.flatMap((product) => (product.industry ? [product.industry] : [])),
	).size,
};

export const catalogStatLabels = {
	productCount: `${catalogStats.productCount}`,
	categoryCount: `${catalogStats.categoryCount}`,
	industryCount: `${catalogStats.industryCount}`,
	averageSetupTime: "<10 min",
};
