import type { Metadata } from "next";
import { IntentLandingPage } from "@/components/shared/intent-landing-page";
import { intentPagesBySlug } from "@/data/intent-pages";
import { generateMarketingPageMetadata } from "@/lib/seo";

const page = intentPagesBySlug["paperclip-recruiting-agents"];

export const metadata: Metadata = generateMarketingPageMetadata({
	title: "Paperclip Recruiting Agents and Hiring Ops Packages | ClipMarts",
	description: page.description,
	path: "/paperclip-recruiting-agents",
});

export default function PaperclipRecruitingAgentsPage() {
	return <IntentLandingPage page={page} />;
}
