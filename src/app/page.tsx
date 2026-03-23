import type { Metadata } from "next";
import { CategoryGrid } from "@/components/home/category-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { FeaturedBundles } from "@/components/home/featured-bundles";
import { Hero } from "@/components/home/hero";
import { IntentGuides } from "@/components/home/intent-guides";
import { ValueProps } from "@/components/home/value-props";
import { catalogStatLabels } from "@/data/catalog-stats";

export const metadata: Metadata = {
	title: "Buy Paperclip Skills, Company Templates & ClipHub Alternative | ClipMarts",
	description:
		`Buy ${catalogStatLabels.productCount}+ Paperclip skills, company templates, CLAUDE.md configs, MCP bundles, and workflow recipes. The largest third-party Paperclip ClipHub alternative for sales, recruiting, ecommerce, finance, and operations AI teams.`,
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
