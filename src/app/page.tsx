import type { Metadata } from "next";
import { CategoryGrid } from "@/components/home/category-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { FeaturedBundles } from "@/components/home/featured-bundles";
import { Hero } from "@/components/home/hero";
import { ValueProps } from "@/components/home/value-props";
import { catalogStatLabels } from "@/data/catalog-stats";

export const metadata: Metadata = {
	title: "ClipMarts - The Marketplace for Paperclip AI Agents",
	description:
		`Browse ${catalogStatLabels.productCount}+ production-ready AI agent company templates, skills, CLAUDE.md configs, MCP bundles, and workflow recipes for Paperclip. Free and paid products, deploy in minutes.`,
	alternates: {
		canonical: "https://clipmarts.com",
	},
};

export default function HomePage() {
	return (
		<>
			<Hero />
			<FeaturedBundles />
			<CategoryGrid />
			<ValueProps />
			<CtaBanner />
		</>
	);
}
