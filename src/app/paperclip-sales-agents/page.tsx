import type { Metadata } from "next";
import { IntentLandingPage } from "@/components/shared/intent-landing-page";
import { intentPagesBySlug } from "@/data/intent-pages";
import { generateMarketingPageMetadata } from "@/lib/seo";

const page = intentPagesBySlug["paperclip-sales-agents"];

export const metadata: Metadata = generateMarketingPageMetadata({
	title: "Paperclip Sales Agents and Sales Team Templates | ClipMarts",
	description: page.description,
	path: "/paperclip-sales-agents",
});

export default function PaperclipSalesAgentsPage() {
	return <IntentLandingPage page={page} />;
}
