export type Difficulty = "beginner" | "intermediate" | "advanced";
export type PriceTier = "free" | "starter" | "operator" | "company";

export type Industry =
	| "marketing"
	| "sales"
	| "engineering"
	| "operations"
	| "finance"
	| "legal"
	| "hr"
	| "healthcare"
	| "education"
	| "creative"
	| "data-analytics"
	| "customer-success"
	| "real-estate"
	| "ecommerce";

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
	price: number; // 0 = free, 9 = starter, 29 = pro, 79 = enterprise
	difficulty: Difficulty;
	setupTime: string;
	agentCount?: number;
	industry?: Industry;
	compatibility: string[];
	tags: string[];
	contents: string[];
	previewCode: string;
	featured: boolean;
	isNew: boolean;
	avatar?: string;
	author?: string;
	createdAt?: string;
	downloads?: number;
	priceTier?: PriceTier;
	salesPriority?: number;
	idealFor?: string[];
	outcomes?: string[];
	deliverables?: string[];
	whyBuy?: string;
}

export interface Category {
	slug: CategorySlug;
	name: string;
	tagline: string;
	description: string;
	icon: string; // lucide icon name
	productCount?: number;
}

export type SortOption =
	| "popular"
	| "price-low"
	| "price-high"
	| "newest"
	| "most-downloaded";

export type PriceRange = "all" | "free" | "under-20" | "20-50" | "50-plus";

export interface FilterState {
	query: string;
	category: CategorySlug | "all";
	industry: Industry | "all";
	priceRange: PriceRange;
	difficulty: Difficulty | "all";
	sort: SortOption;
}
