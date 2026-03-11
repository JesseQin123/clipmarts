import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import "./globals.css";

export const metadata: Metadata = {
	title: {
		default: "ClipMarts - AI Agent Marketplace",
		template: "%s | ClipMarts",
	},
	description:
		"Curated AI agent company templates, skills, CLAUDE.md configs, MCP bundles, and workflow recipes. The marketplace they haven't built yet.",
	keywords: [
		"clipmart",
		"paperclip marketplace",
		"AI agent marketplace",
		"CLAUDE.md templates",
		"paperclip company template",
		"one-person AI company",
		"MCP server bundle",
	],
	metadataBase: new URL("https://clipmarts.com"),
	openGraph: {
		type: "website",
		locale: "en_US",
		siteName: "ClipMarts",
		title: "ClipMarts - AI Agent Marketplace",
		description:
			"Curated AI agent company templates, skills, CLAUDE.md configs, MCP bundles, and workflow recipes. The marketplace they haven't built yet.",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className="dark" suppressHydrationWarning>
			<body className="antialiased">
				<ThemeProvider
					attribute="class"
					defaultTheme="dark"
					forcedTheme="dark"
					disableTransitionOnChange
				>
					<Header />
					<main className="min-h-[100dvh]">{children}</main>
					<Footer />
				</ThemeProvider>
			</body>
		</html>
	);
}
