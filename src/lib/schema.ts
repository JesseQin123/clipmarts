import type { Category, Product } from "@/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://clipmarts.com";

export function generateOrganizationSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: "ClipMarts",
		url: BASE_URL,
		logo: `${BASE_URL}/icon.png`,
		description:
			"Curated marketplace for AI agent infrastructure — company templates, skills, CLAUDE.md configs, MCP bundles, and workflow recipes.",
		foundingDate: "2026",
		sameAs: [],
	};
}

export function generateWebSiteSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: "ClipMarts",
		url: BASE_URL,
		description:
			"Curated marketplace for AI agent infrastructure — company templates, skills, CLAUDE.md configs, MCP bundles, and workflow recipes.",
		potentialAction: {
			"@type": "SearchAction",
			target: {
				"@type": "EntryPoint",
				urlTemplate: `${BASE_URL}/browse?q={search_term_string}`,
			},
			"query-input": "required name=search_term_string",
		},
	};
}

export function generateProductSchema(product: Product) {
	const additionalProperties: Array<{
		"@type": string;
		name: string;
		value: string | number;
	}> = [];
	if (product.agentCount) {
		additionalProperties.push({
			"@type": "PropertyValue",
			name: "Agent Count",
			value: product.agentCount,
		});
	}
	if (product.industry) {
		additionalProperties.push({
			"@type": "PropertyValue",
			name: "Industry",
			value: product.industry
				.split("-")
				.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
				.join(" "),
		});
	}

	return {
		"@context": "https://schema.org",
		"@type": ["Product", "SoftwareApplication"],
		name: product.name,
		description: product.description || product.tagline,
		url: `${BASE_URL}/product/${product.slug}`,
		brand: {
			"@type": "Organization",
			name: "ClipMarts",
		},
		category: product.category
			.split("-")
			.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
			.join(" "),
		offers: {
			"@type": "Offer",
			price: product.price,
			priceCurrency: "USD",
			availability: "https://schema.org/InStock",
			url: `${BASE_URL}/product/${product.slug}`,
			seller: {
				"@type": "Organization",
				name: "ClipMarts",
			},
		},
		...(additionalProperties.length > 0 && {
			additionalProperty: additionalProperties,
		}),
	};
}

export function generateFAQSchema(
	items: { question: string; answer: string }[],
) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.answer,
			},
		})),
	};
}

export function generateBreadcrumbSchema(
	items: { name: string; url?: string }[],
) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			...(item.url && { item: item.url }),
		})),
	};
}

export function generateCollectionPageSchema(
	category: Category,
	products: Product[],
) {
	return {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: category.name,
		description: `${category.tagline}. ${category.description}`,
		url: `${BASE_URL}/category/${category.slug}`,
		mainEntity: {
			"@type": "ItemList",
			numberOfItems: products.length,
			itemListElement: products.map((product, index) => ({
				"@type": "ListItem",
				position: index + 1,
				url: `${BASE_URL}/product/${product.slug}`,
				name: product.name,
			})),
		},
	};
}
