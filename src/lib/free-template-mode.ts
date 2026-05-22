import type { Product } from "@/types/product";

const FREE_TEMPLATE_CATEGORIES = new Set<Product["category"]>([
	"company-templates",
]);

export const FREE_TEMPLATE_TRACKING_BOUNDARY =
	"Free template downloads collect email, product slug, and optional UTM fields for delivery and interest tracking only. They do not create a Stripe checkout session.";

export function isFreeTemplateDownloadMode() {
	return process.env.NEXT_PUBLIC_FREE_TEMPLATE_DOWNLOAD_MODE !== "false";
}

export function isFreeTemplateProduct(product: Pick<Product, "category">) {
	return (
		isFreeTemplateDownloadMode() && FREE_TEMPLATE_CATEGORIES.has(product.category)
	);
}

export function applyFreeTemplateDownloadMode(product: Product): Product {
	if (!isFreeTemplateProduct(product)) {
		return product;
	}

	return {
		...product,
		price: 0,
		tags: product.tags.includes("free")
			? product.tags
			: [...product.tags, "free"],
	};
}
