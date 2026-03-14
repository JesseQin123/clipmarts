import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { intentPages } from "@/data/intent-pages";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://clipmarts.com";

	const staticPages: MetadataRoute.Sitemap = [
		{
			url: baseUrl,
			lastModified: new Date(),
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${baseUrl}/browse`,
			lastModified: new Date(),
			changeFrequency: "weekly",
			priority: 0.9,
		},
		{
			url: `${baseUrl}/about`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${baseUrl}/contact`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.6,
		},
		{
			url: `${baseUrl}/dashboard`,
			lastModified: new Date(),
			changeFrequency: "weekly",
			priority: 0.5,
		},
		...intentPages.map((page) => ({
			url: `${baseUrl}/${page.slug}`,
			lastModified: new Date(),
			changeFrequency: "weekly" as const,
			priority: 0.85,
		})),
	];

	const productPages: MetadataRoute.Sitemap = products.map((p) => ({
		url: `${baseUrl}/product/${p.slug}`,
		lastModified: new Date(),
		changeFrequency: "weekly",
		priority: 0.8,
	}));

	const categoryPages: MetadataRoute.Sitemap = categories.map((c) => ({
		url: `${baseUrl}/category/${c.slug}`,
		lastModified: new Date(),
		changeFrequency: "weekly",
		priority: 0.8,
	}));

	return [...staticPages, ...productPages, ...categoryPages];
}
