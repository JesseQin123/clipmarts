import type { Metadata } from "next";
import { catalogStatLabels } from "@/data/catalog-stats";

export const metadata: Metadata = {
	title: "Browse Marketplace",
	description:
		`Browse ${catalogStatLabels.productCount}+ production-ready AI agent products. Company templates, agent skills, CLAUDE.md configs, MCP server bundles, and workflow recipes for Paperclip.`,
	alternates: {
		canonical: "https://clipmarts.com/browse",
	},
};

export default function BrowseLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
