import type { Metadata } from "next";
import { BusinessProblems } from "@/components/home/business-problems";
import { CategoryGrid } from "@/components/home/category-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { FeaturedBundles } from "@/components/home/featured-bundles";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { IntentGuides } from "@/components/home/intent-guides";
import { PaperclipIntegration } from "@/components/home/paperclip-integration";
import { HomepageFAQ } from "@/components/home/homepage-faq";
import { catalogStatLabels } from "@/data/catalog-stats";

export const metadata: Metadata = {
	title: "Buy Paperclip Skills, Company Templates & Cliphub Alternative | ClipMarts",
	description:
		`Buy ${catalogStatLabels.productCount}+ Paperclip skills, company templates, CLAUDE.md configs, MCP bundles, and workflow recipes. The largest third-party Paperclip Cliphub alternative for sales, recruiting, ecommerce, finance, and operations AI teams.`,
	alternates: {
		canonical: "https://clipmarts.com",
	},
};

export default function HomePage() {
	return (
		<>
			<Hero />
			<IntentGuides />
			<HowItWorks />
			<FeaturedBundles />
			<PaperclipIntegration />
			<BusinessProblems />
			<CategoryGrid />
			<HomepageFAQ />
			<CtaBanner />
		</>
	);
}
