import type { Metadata } from "next";
import { IntentLandingPage } from "@/components/shared/intent-landing-page";
import { intentPagesBySlug } from "@/data/intent-pages";
import { generateMarketingPageMetadata } from "@/lib/seo";

const page = intentPagesBySlug["paperclip-skills"];

export const metadata: Metadata = generateMarketingPageMetadata({
	title: "Paperclip Skills for Sales, Recruiting, and Ops | ClipMarts",
	description: page.description,
	path: "/paperclip-skills",
});

export default function PaperclipSkillsPage() {
	return <IntentLandingPage page={page} />;
}
