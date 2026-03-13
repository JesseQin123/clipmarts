/**
 * Generate OG images for all products and categories using Fal.AI + Sharp
 *
 * Usage:
 *   npx tsx scripts/generate-og-images.ts                    # Generate all
 *   npx tsx scripts/generate-og-images.ts --slug=dev-shop    # Single product
 *   npx tsx scripts/generate-og-images.ts --categories       # Categories only
 *   npx tsx scripts/generate-og-images.ts --skip-existing    # Skip if file exists
 */

import { fal } from "@fal-ai/client";
import fs from "fs";
import path from "path";
import sharp from "sharp";

// Import product/category data directly (works with tsx)
import { categories } from "../src/data/categories";
import { products } from "../src/data/products";

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const OUTPUT_DIR = path.join(process.cwd(), "public/og");

// ── Parse CLI args ──
const args = process.argv.slice(2);
const slugFilter = args.find((a) => a.startsWith("--slug="))?.split("=")[1];
const categoriesOnly = args.includes("--categories");
const skipExisting = args.includes("--skip-existing");

// ── Fal.AI setup ──
fal.config({ credentials: process.env.FAL_API_KEY });

// ── Category-based prompt themes ──
const categoryThemes: Record<string, string> = {
	"company-templates":
		"futuristic minimalist office with holographic displays and neon green accent lighting, dark background, tech startup aesthetic",
	"agent-skills":
		"abstract neural network visualization with glowing green nodes and dark pathways, cyberpunk style, digital brain concept",
	"claude-configs":
		"elegant dark terminal screen with green code lines floating in 3D space, matrix-style digital rain, minimal and clean",
	"mcp-bundles":
		"interconnected server nodes with glowing green connection lines on dark background, network topology visualization, futuristic data center",
	"workflow-recipes":
		"abstract flowing pipeline with glowing green arrows and dark geometric shapes, automation concept art, clean technical illustration",
};

// ── Industry accent themes ──
const industryAccents: Record<string, string> = {
	marketing: "digital marketing dashboard elements",
	sales: "sales funnel and CRM interface elements",
	engineering: "code editor and terminal elements",
	operations: "workflow diagram and process elements",
	finance: "financial charts and data visualization",
	legal: "document and contract elements",
	hr: "people network and org chart elements",
	healthcare: "medical data and health monitoring elements",
	education: "learning platform and course elements",
	creative: "design tools and creative canvas elements",
	"data-analytics": "data visualization and chart elements",
	"customer-success": "customer journey and support elements",
	"real-estate": "property dashboard and listing elements",
	ecommerce: "shopping cart and product catalog elements",
};

function buildPrompt(
	name: string,
	category: string,
	industry?: string,
): string {
	const theme =
		categoryThemes[category] || categoryThemes["company-templates"];
	const accent = industry ? `, with subtle ${industryAccents[industry] || ""}` : "";
	return `${theme}${accent}, ultra high quality, 4k, cinematic lighting, no text, no watermark, no people, wide aspect ratio banner image`;
}

async function generateBackground(prompt: string): Promise<Buffer> {
	const result = await fal.subscribe("fal-ai/flux/schnell", {
		input: {
			prompt,
			image_size: { width: OG_WIDTH, height: OG_HEIGHT },
			num_images: 1,
		},
	});

	const imageUrl = (result.data as { images: { url: string }[] }).images[0]
		.url;
	const response = await fetch(imageUrl);
	return Buffer.from(await response.arrayBuffer());
}

function createTextOverlaySvg(
	title: string,
	subtitle: string,
	badge: string,
	priceText: string,
): string {
	// Truncate title if too long
	const maxTitleLen = 35;
	const displayTitle =
		title.length > maxTitleLen ? title.slice(0, maxTitleLen - 1) + "…" : title;

	// Truncate subtitle
	const maxSubLen = 70;
	const displaySub =
		subtitle.length > maxSubLen
			? subtitle.slice(0, maxSubLen - 1) + "…"
			: subtitle;

	return `
		<svg width="${OG_WIDTH}" height="${OG_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
			<defs>
				<linearGradient id="overlay" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stop-color="rgba(0,0,0,0)" />
					<stop offset="30%" stop-color="rgba(0,0,0,0.2)" />
					<stop offset="70%" stop-color="rgba(0,0,0,0.75)" />
					<stop offset="100%" stop-color="rgba(0,0,0,0.92)" />
				</linearGradient>
			</defs>

			<!-- Dark gradient overlay -->
			<rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#overlay)" />

			<!-- Top accent line -->
			<rect x="0" y="0" width="${OG_WIDTH}" height="4" fill="#00ff88" />

			<!-- Category badge -->
			<rect x="60" y="${OG_HEIGHT - 240}" width="${badge.length * 12 + 32}" height="34" rx="6" fill="#00ff88" />
			<text x="76" y="${OG_HEIGHT - 216}" font-family="system-ui, Helvetica, Arial, sans-serif" font-size="16" font-weight="700" fill="#09090b">${escapeXml(badge)}</text>

			<!-- Price badge -->
			<rect x="${76 + badge.length * 12 + 32}" y="${OG_HEIGHT - 240}" width="${priceText.length * 11 + 24}" height="34" rx="6" fill="rgba(255,255,255,0.12)" />
			<text x="${88 + badge.length * 12 + 32}" y="${OG_HEIGHT - 216}" font-family="system-ui, Helvetica, Arial, sans-serif" font-size="16" font-weight="600" fill="#fafafa">${escapeXml(priceText)}</text>

			<!-- Title -->
			<text x="60" y="${OG_HEIGHT - 145}" font-family="system-ui, Helvetica, Arial, sans-serif" font-size="48" font-weight="800" fill="#fafafa" letter-spacing="-1">${escapeXml(displayTitle)}</text>

			<!-- Subtitle -->
			<text x="60" y="${OG_HEIGHT - 100}" font-family="system-ui, Helvetica, Arial, sans-serif" font-size="22" font-weight="400" fill="#a1a1aa">${escapeXml(displaySub)}</text>

			<!-- ClipMarts branding -->
			<text x="60" y="${OG_HEIGHT - 40}" font-family="system-ui, Helvetica, Arial, sans-serif" font-size="18" font-weight="700" fill="#52525b">ClipMarts</text>
			<circle cx="${138}" cy="${OG_HEIGHT - 46}" r="4" fill="#00ff88" />
			<text x="${160}" y="${OG_HEIGHT - 40}" font-family="system-ui, Helvetica, Arial, sans-serif" font-size="16" fill="#3f3f46">clipmarts.com</text>
		</svg>
	`;
}

function escapeXml(str: string): string {
	return str
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

function formatPrice(price: number): string {
	if (price === 0) return "Free";
	return `$${price}`;
}

function getCategoryName(slug: string): string {
	const cat = categories.find((c) => c.slug === slug);
	return cat?.name ?? slug;
}

async function compositeImage(
	background: Buffer,
	svgOverlay: string,
): Promise<Buffer> {
	return sharp(background)
		.resize(OG_WIDTH, OG_HEIGHT, { fit: "cover" })
		.composite([{ input: Buffer.from(svgOverlay), top: 0, left: 0 }])
		.png({ quality: 90 })
		.toBuffer();
}

async function generateProductOG(product: {
	slug: string;
	name: string;
	tagline: string;
	category: string;
	price: number;
	industry?: string;
}) {
	const outPath = path.join(OUTPUT_DIR, "product", `${product.slug}.png`);
	if (skipExisting && fs.existsSync(outPath)) {
		console.log(`  ⏭  ${product.slug} (exists)`);
		return;
	}

	console.log(`  🎨 ${product.slug} ...`);
	const prompt = buildPrompt(product.name, product.category, product.industry);
	const bg = await generateBackground(prompt);
	const svg = createTextOverlaySvg(
		product.name,
		product.tagline,
		getCategoryName(product.category),
		formatPrice(product.price),
	);
	const final = await compositeImage(bg, svg);
	fs.writeFileSync(outPath, final);
	console.log(`  ✅ ${product.slug}`);
}

async function generateCategoryOG(cat: {
	slug: string;
	name: string;
	tagline: string;
}) {
	const outPath = path.join(OUTPUT_DIR, "category", `${cat.slug}.png`);
	if (skipExisting && fs.existsSync(outPath)) {
		console.log(`  ⏭  ${cat.slug} (exists)`);
		return;
	}

	console.log(`  🎨 ${cat.slug} ...`);
	const prompt = buildPrompt(cat.name, cat.slug);
	const bg = await generateBackground(prompt);
	const productCount = products.filter((p) => p.category === cat.slug).length;
	const svg = createTextOverlaySvg(
		cat.name,
		cat.tagline,
		`${productCount} Products`,
		"Browse All",
	);
	const final = await compositeImage(bg, svg);
	fs.writeFileSync(outPath, final);
	console.log(`  ✅ ${cat.slug}`);
}

async function main() {
	if (!process.env.FAL_API_KEY) {
		console.error("❌ FAL_API_KEY environment variable is required");
		process.exit(1);
	}

	fs.mkdirSync(path.join(OUTPUT_DIR, "product"), { recursive: true });
	fs.mkdirSync(path.join(OUTPUT_DIR, "category"), { recursive: true });

	if (slugFilter) {
		// Single product
		const product = products.find((p) => p.slug === slugFilter);
		if (!product) {
			// Try as category
			const cat = categories.find((c) => c.slug === slugFilter);
			if (!cat) {
				console.error(`❌ No product or category found with slug: ${slugFilter}`);
				process.exit(1);
			}
			console.log(`\n📦 Generating category OG: ${cat.name}`);
			await generateCategoryOG(cat);
			return;
		}
		console.log(`\n📦 Generating product OG: ${product.name}`);
		await generateProductOG(product);
		return;
	}

	if (!categoriesOnly) {
		console.log(`\n📦 Generating OG images for ${products.length} products...\n`);
		// Process in batches of 3 to avoid rate limits
		for (let i = 0; i < products.length; i += 3) {
			const batch = products.slice(i, i + 3);
			await Promise.all(batch.map(generateProductOG));
		}
	}

	console.log(`\n📁 Generating OG images for ${categories.length} categories...\n`);
	for (const cat of categories) {
		await generateCategoryOG(cat);
	}

	console.log("\n✅ Done! OG images saved to public/og/");
}

main().catch((err) => {
	console.error("❌ Fatal error:", err);
	process.exit(1);
});
