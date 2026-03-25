import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { UtmCapture } from "@/components/shared/utm-capture";
import { catalogStatLabels } from "@/data/catalog-stats";
import {
	generateOrganizationSchema,
	generateWebSiteSchema,
} from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = {
	title: {
		default: "ClipMarts - Paperclip Skills & Cliphub Alternative | AI Agent Marketplace",
		template: "%s | ClipMarts",
	},
	description:
		`The largest third-party Paperclip marketplace. Buy ${catalogStatLabels.productCount}+ production-ready skills, company templates, CLAUDE.md configs, MCP bundles, and workflow recipes. A Cliphub alternative with more skills for sales, recruiting, ecommerce, finance, and operations.`,
	keywords: [
		"cliphub",
		"paperclip cliphub",
		"clipmart",
		"clipmarts",
		"paperclip marketplace",
		"paperclip skills",
		"paperclip company templates",
		"paperclip skill store",
		"paperclip agent marketplace",
		"paperclip sales agents",
		"paperclip recruiting agents",
		"AI agent marketplace",
		"CLAUDE.md templates",
		"paperclip company template",
		"one-person AI company",
		"MCP server bundle",
		"AI agent templates",
		"paperclip company",
		"MCP server configuration",
		"buy paperclip skills",
		"paperclip cliphub alternative",
	],
	metadataBase: new URL("https://clipmarts.com"),
	alternates: {
		canonical: "https://clipmarts.com",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		siteName: "ClipMarts",
		title: "ClipMarts - Paperclip Skills & Cliphub Alternative | AI Agent Marketplace",
		description:
			`The largest third-party Paperclip marketplace. ${catalogStatLabels.productCount}+ skills, company templates, CLAUDE.md configs, MCP bundles, and workflow recipes. A Cliphub alternative for AI agent teams.`,
	},
	twitter: {
		card: "summary_large_image",
		title: "ClipMarts - Paperclip Skills & Cliphub Alternative",
		description:
			`${catalogStatLabels.productCount}+ Paperclip skills, company templates, configs, MCP bundles, and workflow recipes. The largest third-party Cliphub alternative.`,
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className="antialiased">
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(generateOrganizationSchema()),
					}}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(generateWebSiteSchema()),
					}}
				/>
				<ThemeProvider
					attribute="class"
					defaultTheme="dark"
					enableSystem
					disableTransitionOnChange
				>
					<Header />
					<main className="min-h-[100dvh]">{children}</main>
					<Footer />
				</ThemeProvider>
				<UtmCapture />
				<Analytics />
			</body>
		</html>
	);
}
