import type { Metadata } from "next";
import { CategoryGrid } from "@/components/home/category-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { FeaturedBundles } from "@/components/home/featured-bundles";
import { Hero } from "@/components/home/hero";
import { IntentGuides } from "@/components/home/intent-guides";
import { ValueProps } from "@/components/home/value-props";
import { catalogStatLabels } from "@/data/catalog-stats";

export const metadata: Metadata = {
	title: "Buy Paperclip Skills, Company Templates, and AI Agent Teams | ClipMarts",
	description:
		`Buy ${catalogStatLabels.productCount}+ Paperclip skills, company templates, configs, MCP bundles, and workflow recipes. Start with sales, recruiting, ecommerce, finance, and other production-ready AI teams.`,
	alternates: {
		canonical: "https://clipmarts.com",
	},
};

export default function HomePage() {
	return (
		<>
			<Hero />
			<IntentGuides />
			<FeaturedBundles />
			<CategoryGrid />
			<ValueProps />
			<CtaBanner />
		</>
	);
}
