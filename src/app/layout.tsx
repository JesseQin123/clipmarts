import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { catalogStatLabels } from "@/data/catalog-stats";
import {
	generateOrganizationSchema,
	generateWebSiteSchema,
} from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = {
	title: {
		default: "ClipMarts - AI Agent Marketplace",
		template: "%s | ClipMarts",
	},
	description:
		`The third-party marketplace for Paperclip AI agent companies. Browse ${catalogStatLabels.productCount}+ production-ready company templates, agent skills, CLAUDE.md configs, MCP server bundles, and workflow recipes.`,
	keywords: [
		"clipmart",
		"paperclip marketplace",
		"AI agent marketplace",
		"CLAUDE.md templates",
		"paperclip company template",
		"one-person AI company",
		"MCP server bundle",
		"AI agent templates",
		"paperclip company",
		"MCP server configuration",
	],
	metadataBase: new URL("https://clipmarts.com"),
	alternates: {
		canonical: "https://clipmarts.com",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		siteName: "ClipMarts",
		title: "ClipMarts - The Marketplace for Paperclip AI Agents",
		description:
			`The third-party marketplace for Paperclip AI agent companies. Browse ${catalogStatLabels.productCount}+ production-ready company templates, agent skills, CLAUDE.md configs, MCP server bundles, and workflow recipes.`,
	},
	twitter: {
		card: "summary_large_image",
		title: "ClipMarts - The Marketplace for Paperclip AI Agents",
		description:
			`The third-party marketplace for Paperclip AI agent companies. Browse ${catalogStatLabels.productCount}+ company templates, agent skills, CLAUDE.md configs, MCP bundles, and workflow recipes.`,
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
				<Analytics />
			</body>
		</html>
	);
}
