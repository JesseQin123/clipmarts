import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Browse Marketplace",
	description:
		"Browse 54+ production-ready AI agent products. Company templates, agent skills, CLAUDE.md configs, MCP server bundles, and workflow recipes for Paperclip.",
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
