import { NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/products";
import { readSkillMarkdown } from "@/lib/skill-manifest";

interface RouteParams {
	params: Promise<{ slug: string }>;
}

/**
 * GET /api/skills/:slug
 *
 * Returns a skill manifest that the Solo Unicorn Platform can consume
 * via its `POST /skills/import` endpoint with source `clipmarts:<slug>`.
 *
 * Response format matches the Platform's companySkillCreateSchema:
 * { name, slug, description, markdown, sourceType, sourceLocator, trustLevel, metadata }
 */
export async function GET(_request: Request, { params }: RouteParams) {
	const { slug } = await params;
	const product = getProductBySlug(slug);

	if (!product) {
		return NextResponse.json(
			{ error: "Product not found" },
			{ status: 404 },
		);
	}

	const markdown = readSkillMarkdown(slug, product.category);

	if (!markdown) {
		return NextResponse.json(
			{ error: "Skill content not available for this product" },
			{ status: 404 },
		);
	}

	const manifest = {
		name: product.name,
		slug: product.slug,
		description: product.tagline,
		markdown,
		sourceType: "catalog" as const,
		sourceLocator: `clipmarts:${product.slug}`,
		trustLevel: "markdown_only" as const,
		compatibility: "compatible" as const,
		metadata: {
			clipmarts: {
				category: product.category,
				price: product.price,
				priceTier: product.priceTier ?? (product.price === 0 ? "free" : "starter"),
				difficulty: product.difficulty,
				setupTime: product.setupTime,
				industry: product.industry,
				tags: product.tags,
				compatibility: product.compatibility,
			},
		},
	};

	return NextResponse.json(manifest, {
		headers: {
			"Cache-Control": "public, max-age=3600",
		},
	});
}
