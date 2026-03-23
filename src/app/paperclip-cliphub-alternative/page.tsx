import type { Metadata } from "next";
import { IntentLandingPage } from "@/components/shared/intent-landing-page";
import { intentPagesBySlug } from "@/data/intent-pages";
import { generateMarketingPageMetadata } from "@/lib/seo";

const page = intentPagesBySlug["paperclip-cliphub-alternative"];

export const metadata: Metadata = generateMarketingPageMetadata({
	title: "Cliphub Alternative — Paperclip Skills & Templates | ClipMarts",
	description: page.description,
	path: "/paperclip-cliphub-alternative",
});

export default function CliphubAlternativePage() {
	return <IntentLandingPage page={page} />;
}
