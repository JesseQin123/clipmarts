import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
	title: "Privacy Policy",
	description:
		"Privacy Policy for ClipMarts. Learn how we collect, use, and protect your information.",
	alternates: {
		canonical: "https://clipmarts.com/privacy",
	},
};

const lastUpdated = "March 13, 2026";

export default function PrivacyPage() {
	return (
		<Container className="py-12 md:py-16">
			<div className="mx-auto max-w-3xl">
				<h1 className="text-3xl font-bold tracking-tighter md:text-5xl">
					Privacy Policy
				</h1>
				<p className="mt-4 text-sm text-muted-foreground">
					Last updated: {lastUpdated}
				</p>

				<div className="mt-12 space-y-10">
					<Section title="1. Information We Collect">
						<p>
							We collect information you provide directly when using ClipMarts:
						</p>
						<ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
							<li>
								<strong className="text-foreground">Account information:</strong>{" "}
								Email address and password when you create an account
							</li>
							<li>
								<strong className="text-foreground">Payment information:</strong>{" "}
								Processed entirely by Stripe — we never store card numbers,
								CVVs, or full payment details on our servers
							</li>
							<li>
								<strong className="text-foreground">Contact information:</strong>{" "}
								Name, email, and message content when you use our contact form
							</li>
							<li>
								<strong className="text-foreground">Usage data:</strong>{" "}
								Anonymous page views and interactions collected via Vercel
								Analytics (no cookies, no personal identifiers)
							</li>
						</ul>
					</Section>

					<Section title="2. How We Use Your Information">
						<p>We use collected information to:</p>
						<ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
							<li>Process purchases and deliver products</li>
							<li>Manage your account and purchase history</li>
							<li>Respond to support requests and refund inquiries</li>
							<li>Send transactional emails (order confirmations, receipts)</li>
							<li>
								Improve the site and understand usage patterns (aggregate data
								only)
							</li>
						</ul>
						<p>
							We do not sell, rent, or share your personal information with third
							parties for marketing purposes.
						</p>
					</Section>

					<Section title="3. Third-Party Services">
						<p>We use the following third-party services:</p>
						<ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
							<li>
								<strong className="text-foreground">Stripe</strong> — Payment
								processing. Subject to{" "}
								<a
									href="https://stripe.com/privacy"
									target="_blank"
									rel="noopener noreferrer"
									className="text-emerald-600 underline underline-offset-4 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
								>
									Stripe&apos;s Privacy Policy
								</a>
							</li>
							<li>
								<strong className="text-foreground">Supabase</strong> —
								Authentication and database hosting
							</li>
							<li>
								<strong className="text-foreground">Vercel</strong> — Site
								hosting and privacy-focused analytics (no cookies)
							</li>
						</ul>
					</Section>

					<Section title="4. Cookies">
						<p>
							ClipMarts uses minimal cookies. We do not use advertising or
							tracking cookies. The only cookies used are:
						</p>
						<ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
							<li>
								<strong className="text-foreground">Authentication cookies:</strong>{" "}
								To maintain your login session if you create an account
							</li>
							<li>
								<strong className="text-foreground">Theme preference:</strong>{" "}
								To remember your light/dark mode choice
							</li>
						</ul>
						<p>
							Vercel Analytics does not use cookies and collects only anonymous,
							aggregate data.
						</p>
					</Section>

					<Section title="5. Data Retention">
						<p>
							We retain your account and purchase data for as long as your
							account is active or as needed to provide services. Contact form
							submissions are retained for 90 days to resolve support inquiries.
							You may request deletion of your data at any time by contacting us.
						</p>
					</Section>

					<Section title="6. Data Security">
						<p>
							We take reasonable measures to protect your information. All data
							is transmitted over HTTPS. Payment data is handled entirely by
							Stripe&apos;s PCI-compliant infrastructure. Database access is
							restricted and encrypted at rest.
						</p>
					</Section>

					<Section title="7. Your Rights">
						<p>You have the right to:</p>
						<ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
							<li>Access the personal data we hold about you</li>
							<li>Request correction of inaccurate data</li>
							<li>Request deletion of your data</li>
							<li>Opt out of marketing emails at any time</li>
						</ul>
						<p>
							To exercise any of these rights, contact us at{" "}
							<a
								href="/contact"
								className="text-emerald-600 underline underline-offset-4 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
							>
								clipmarts.com/contact
							</a>
							.
						</p>
					</Section>

					<Section title="8. Children">
						<p>
							ClipMarts is not directed at children under 13. We do not
							knowingly collect personal information from children. If you
							believe a child has provided us with personal data, please contact
							us and we will delete it.
						</p>
					</Section>

					<Section title="9. Changes to This Policy">
						<p>
							We may update this privacy policy from time to time. Changes will
							be posted on this page with an updated date. Continued use of the
							site after changes constitutes acceptance.
						</p>
					</Section>

					<Section title="10. Contact">
						<p>
							Questions about this privacy policy? Contact us at{" "}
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
