import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
	title: "Terms of Service",
	description:
		"Terms of Service for ClipMarts, the curated marketplace for AI agent infrastructure.",
	alternates: {
		canonical: "https://clipmarts.com/terms",
	},
};

const lastUpdated = "March 13, 2026";

export default function TermsPage() {
	return (
		<Container className="py-12 md:py-16">
			<div className="mx-auto max-w-3xl">
				<h1 className="text-3xl font-bold tracking-tighter md:text-5xl">
					Terms of Service
				</h1>
				<p className="mt-4 text-sm text-muted-foreground">
					Last updated: {lastUpdated}
				</p>

				<div className="mt-12 space-y-10">
					<Section title="1. Acceptance of Terms">
						<p>
							By accessing or using ClipMarts (&quot;clipmarts.com&quot;), you
							agree to be bound by these Terms of Service. If you do not agree,
							do not use the site.
						</p>
					</Section>

					<Section title="2. Description of Service">
						<p>
							ClipMarts is a curated marketplace for AI agent infrastructure
							products, including company templates, agent skills, CLAUDE.md
							configurations, MCP server bundles, and workflow recipes. Products
							are digital files delivered electronically.
						</p>
					</Section>

					<Section title="3. Accounts">
						<p>
							An account is not required to purchase products. If you create an
							account, you are responsible for maintaining the confidentiality of
							your credentials. You agree to provide accurate information and to
							update it as needed.
						</p>
					</Section>

					<Section title="4. Purchases and Payment">
						<p>
							All purchases are one-time payments processed securely through
							Stripe. Prices are listed in USD and are subject to change without
							notice. You receive a license to use the purchased files
							immediately upon payment.
						</p>
						<p>
							Free products are available for download without payment. Both free
							and paid products are subject to these terms.
						</p>
					</Section>

					<Section title="5. License and Usage Rights">
						<p>
							Upon purchase, you receive a non-exclusive, non-transferable
							license to use the product files in your own projects, including
							commercial projects. You may modify the files for your own use.
						</p>
						<p>You may not:</p>
						<ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
							<li>
								Resell, redistribute, or share purchased files as standalone
								products
							</li>
							<li>
								Include purchased files in a competing marketplace or template
								library
							</li>
							<li>
								Claim authorship of the original, unmodified files
							</li>
						</ul>
					</Section>

					<Section title="6. Refund Policy">
						<p>
							All products are digital goods delivered instantly upon purchase.
							Due to the nature of digital products, refunds are only available
							for billing errors, duplicate charges, overcharges, or
							non-delivery. See our{" "}
							<a
								href="/refunds"
								className="text-emerald-600 underline underline-offset-4 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
							>
								Refund &amp; Payment Issues page
							</a>{" "}
							for details and to submit a request.
						</p>
					</Section>

					<Section title="7. Intellectual Property">
						<p>
							ClipMarts owns all rights to the site design, branding, and
							original content. Product files are licensed, not sold. Third-party
							names and trademarks (Paperclip, OpenClaw, Anthropic, etc.) belong
							to their respective owners.
						</p>
					</Section>

					<Section title="8. Disclaimer of Warranties">
						<p>
							Products are provided &quot;as is&quot; without warranty of any
							kind. ClipMarts does not guarantee that products will meet your
							specific requirements or work with every configuration. We test
							products before listing, but cannot account for every environment.
						</p>
					</Section>

					<Section title="9. Limitation of Liability">
						<p>
							ClipMarts shall not be liable for any indirect, incidental,
							special, or consequential damages arising from the use of our
							products or services. Our total liability is limited to the amount
							you paid for the specific product in question.
						</p>
					</Section>

					<Section title="10. Independent Marketplace">
						<p>
							ClipMarts is not affiliated with, endorsed by, or connected to
							Paperclip, OpenClaw, Anthropic, or any AI platform vendor. We are
							an independent, third-party marketplace.
						</p>
					</Section>

					<Section title="11. Changes to Terms">
						<p>
							We may update these terms from time to time. Changes will be posted
							on this page with an updated date. Continued use of the site after
							changes constitutes acceptance.
						</p>
					</Section>

					<Section title="12. Contact">
						<p>
							Questions about these terms? Contact us at{" "}
							<a
								href="/contact"
								className="text-emerald-600 underline underline-offset-4 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
							>
								clipmarts.com/contact
							</a>
							.
						</p>
					</Section>
				</div>

				<Separator className="mt-16" />
				<p className="mt-8 text-xs text-muted-foreground">
					ClipMarts is not affiliated with, endorsed by, or connected to
					Paperclip, OpenClaw, Anthropic, or any AI platform vendor.
				</p>
			</div>
		</Container>
	);
}

function Section({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section>
			<h2 className="text-xl font-semibold tracking-tight">{title}</h2>
			<div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
				{children}
			</div>
		</section>
	);
}
