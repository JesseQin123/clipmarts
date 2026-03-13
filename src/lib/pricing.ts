import type { PriceTier } from "@/types/product";

interface PriceTierInfo {
	key: PriceTier;
	label: string;
	shortLabel: string;
	description: string;
	buyer: string;
}

const PRICE_TIERS: Record<number, PriceTierInfo> = {
	0: {
		key: "free",
		label: "Free Starter",
		shortLabel: "Free",
		description: "Test the workflow before you standardize it.",
		buyer: "For solo operators and evaluation",
	},
	9: {
		key: "starter",
		label: "Starter Skill",
		shortLabel: "Starter",
		description: "A focused operating behavior for a single agent or workflow.",
		buyer: "For specialists, founders, and lean teams",
	},
	29: {
		key: "operator",
		label: "Operator Pack",
		shortLabel: "Operator",
		description: "A higher-value system with stronger workflow coverage or integrations.",
		buyer: "For departments, agencies, and ops-heavy teams",
	},
	79: {
		key: "company",
		label: "Company OS",
		shortLabel: "Company",
		description: "A multi-agent operating company packaged for direct deployment.",
		buyer: "For teams replacing process headcount with AI ops",
	},
};

const fallbackTier: PriceTierInfo = {
	key: "operator",
	label: "Operator Pack",
	shortLabel: "Operator",
	description: "A production-ready package for repeatable AI operations.",
	buyer: "For teams standardizing core workflows",
};

export function getPriceTier(price: number): PriceTierInfo {
	return PRICE_TIERS[price] ?? fallbackTier;
}

export function getTierCounts(prices: number[]) {
	return {
		free: prices.filter((price) => price === 0).length,
		starter: prices.filter((price) => price === 9).length,
		operator: prices.filter((price) => price === 29).length,
		company: prices.filter((price) => price === 79).length,
	};
}
