import type { Metadata } from "next";
import type { Category, Product } from "@/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://clipmarts.com";

export function generateProductMetadata(product: Product): Metadata {
	const title = `${product.name} — ClipMarts`;
	const description = product.tagline;
	const ogImage = `${BASE_URL}/og/product/${product.slug}.png`;

	return {
		title,
		description,
		openGraph: {
			title,
			description,
			url: `${BASE_URL}/product/${product.slug}`,
			siteName: "ClipMarts",
			type: "website",
			images: [{ url: ogImage, width: 1200, height: 630, alt: product.name }],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [ogImage],
		},
		alternates: {
			canonical: `${BASE_URL}/product/${product.slug}`,
		},
	};
}

export function generateCategoryMetadata(category: Category): Metadata {
	const title = `${category.name} — ClipMarts`;
	const description = `${category.tagline}. ${category.description}`;
	const ogImage = `${BASE_URL}/og/category/${category.slug}.png`;

	return {
		title,
		description,
		openGraph: {
			title,
			description,
			url: `${BASE_URL}/category/${category.slug}`,
			siteName: "ClipMarts",
			type: "website",
			images: [{ url: ogImage, width: 1200, height: 630, alt: category.name }],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [ogImage],
		},
		alternates: {
			canonical: `${BASE_URL}/category/${category.slug}`,
		},
	};
}

export function generateMarketingPageMetadata({
	title,
	description,
	path,
}: {
	title: string;
	description: string;
	path: string;
}): Metadata {
	return {
		title,
		description,
		openGraph: {
			title,
			description,
			url: `${BASE_URL}${path}`,
			siteName: "ClipMarts",
			type: "website",
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
		},
		alternates: {
			canonical: `${BASE_URL}${path}`,
		},
	};
}
