export type Difficulty = "beginner" | "intermediate" | "advanced";

export type CategorySlug =
	| "company-templates"
	| "agent-skills"
	| "claude-configs"
	| "mcp-bundles"
	| "workflow-recipes";

export interface Product {
	slug: string;
	name: string;
	tagline: string;
	description: string;
	category: CategorySlug;
	price: number; // 0 = free
	stripePriceId: string;
	difficulty: Difficulty;
	setupTime: string;
	agentCount?: number;
	compatibility: string[];
	tags: string[];
	contents: string[];
	previewCode: string;
	featured: boolean;
	isNew: boolean;
}

export interface Category {
	slug: CategorySlug;
	name: string;
	tagline: string;
	description: string;
	icon: string; // lucide icon name
	productCount?: number;
}

export type SortOption = "popular" | "price-low" | "price-high" | "newest";

export type PriceRange = "all" | "free" | "under-20" | "20-50" | "50-plus";

export interface FilterState {
	query: string;
	category: CategorySlug | "all";
	priceRange: PriceRange;
	difficulty: Difficulty | "all";
	sort: SortOption;
}
