import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://clipmarts.com";

	return {
		rules: [
			{
				userAgent: "*",
				allow: "/",
				disallow: ["/api/", "/auth/", "/product/*/success"],
			},
			// Allow AI search crawlers for GEO visibility
			{ userAgent: "GPTBot", allow: "/" },
			{ userAgent: "OAI-SearchBot", allow: "/" },
			{ userAgent: "ChatGPT-User", allow: "/" },
			{ userAgent: "ClaudeBot", allow: "/" },
			{ userAgent: "PerplexityBot", allow: "/" },
			{ userAgent: "Applebot-Extended", allow: "/" },
			// Block AI training crawlers
			{ userAgent: "CCBot", disallow: "/" },
			{ userAgent: "anthropic-ai", disallow: "/" },
			{ userAgent: "Bytespider", disallow: "/" },
			{ userAgent: "cohere-ai", disallow: "/" },
		],
		sitemap: `${baseUrl}/sitemap.xml`,
	};
}
