import type { Metadata } from "next";
import { IntentLandingPage } from "@/components/shared/intent-landing-page";
import { intentPagesBySlug } from "@/data/intent-pages";
import { generateMarketingPageMetadata } from "@/lib/seo";

const page = intentPagesBySlug["paperclip-company-templates"];

export const metadata: Metadata = generateMarketingPageMetadata({
	title: "Paperclip Company Templates to Buy | ClipMarts",
	description: page.description,
	path: "/paperclip-company-templates",
});

export default function PaperclipCompanyTemplatesPage() {
	return <IntentLandingPage page={page} />;
}
