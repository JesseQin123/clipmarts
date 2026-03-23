import { readFileSync, existsSync } from "fs";
import { join } from "path";
import type { CategorySlug } from "@/types/product";

const PRODUCTS_DIR = join(process.cwd(), "products");

/**
 * Category-to-directory mapping for skill content.
 * Each category stores its primary skill file differently.
 */
const SKILL_FILE_MAP: Record<CategorySlug, string> = {
	"agent-skills": "SKILL.md",
	"company-templates": "company.yaml",
	"claude-configs": "CLAUDE.md",
	"mcp-bundles": "SKILL.md",
	"workflow-recipes": "SKILL.md",
};

const CATEGORY_DIR_MAP: Record<CategorySlug, string> = {
	"agent-skills": "agent-skills",
	"company-templates": "company-templates",
	"claude-configs": "claude-configs",
	"mcp-bundles": "mcp-bundles",
	"workflow-recipes": "workflow-recipes",
};

/**
 * Read the primary skill/config markdown for a product.
 * Returns null if the file doesn't exist.
 */
export function readSkillMarkdown(
	slug: string,
	category: CategorySlug,
): string | null {
	const fileName = SKILL_FILE_MAP[category];
	const dirName = CATEGORY_DIR_MAP[category];
	const filePath = join(PRODUCTS_DIR, dirName, slug, fileName);

	if (!existsSync(filePath)) {
		return null;
	}

	return readFileSync(filePath, "utf-8");
}
