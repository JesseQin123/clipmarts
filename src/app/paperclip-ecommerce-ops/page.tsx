import type { Metadata } from "next";
import { IntentLandingPage } from "@/components/shared/intent-landing-page";
import { intentPagesBySlug } from "@/data/intent-pages";
import { generateMarketingPageMetadata } from "@/lib/seo";

const page = intentPagesBySlug["paperclip-ecommerce-ops"];

export const metadata: Metadata = generateMarketingPageMetadata({
	title: "Paperclip Ecommerce Ops Templates and Skills | ClipMarts",
	description: page.description,
	path: "/paperclip-ecommerce-ops",
});

export default function PaperclipEcommerceOpsPage() {
	return <IntentLandingPage page={page} />;
}
