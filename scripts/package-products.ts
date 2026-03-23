import { createWriteStream, existsSync, mkdirSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import archiver from "archiver";
import { convertAll } from "./convert-to-paperclip";

const SCRIPT_DIR = fileURLToPath(new URL(".", import.meta.url));
const PRODUCTS_DIR = join(SCRIPT_DIR, "..", "products");
const OUTPUT_DIR = join(SCRIPT_DIR, "..", "private", "downloads");

async function getProductDirs(): Promise<{ slug: string; path: string }[]> {
	const dirs: { slug: string; path: string }[] = [];
	const categories = await readdir(PRODUCTS_DIR);

	for (const category of categories) {
		const categoryPath = join(PRODUCTS_DIR, category);
		const info = await stat(categoryPath);
		if (!info.isDirectory()) continue;

		const slugs = await readdir(categoryPath);
		for (const slug of slugs) {
			const slugPath = join(categoryPath, slug);
			const slugInfo = await stat(slugPath);
			if (slugInfo.isDirectory()) {
				dirs.push({ slug, path: slugPath });
			}
		}
	}

	return dirs;
}

function zipDirectory(sourceDir: string, outputPath: string): Promise<number> {
	return new Promise((resolve, reject) => {
		const output = createWriteStream(outputPath);
		const archive = archiver("zip", { zlib: { level: 9 } });

		output.on("close", () => resolve(archive.pointer()));
		archive.on("error", reject);

		archive.pipe(output);
		archive.directory(sourceDir, basename(sourceDir));
		archive.finalize();
	});
}

async function main() {
	if (!existsSync(OUTPUT_DIR)) {
		mkdirSync(OUTPUT_DIR, { recursive: true });
	}

	// Generate Paperclip-compatible files before zipping
	console.log("Converting products to Paperclip format...\n");
	await convertAll();
	console.log("");

	const products = await getProductDirs();
	console.log(`Found ${products.length} products to package\n`);

	let total = 0;
	for (const product of products) {
		const outputPath = join(OUTPUT_DIR, `${product.slug}.zip`);
		const files = await readdir(product.path, { recursive: true });
		const fileCount = files.length;
		const bytes = await zipDirectory(product.path, outputPath);
		const sizeKB = (bytes / 1024).toFixed(1);

		console.log(`  ${product.slug} — ${fileCount} files — ${sizeKB} KB`);
		total++;
	}

	console.log(`\nPackaged ${total} products into ${OUTPUT_DIR}`);
}

main().catch((err) => {
	console.error("Package script failed:", err);
	process.exit(1);
});
