import { AlertTriangle, Clock, CreditCard, Mail } from "lucide-react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
	title: "Refund & Payment Issues",
	description:
		"Resolve payment issues on ClipMarts. Report duplicate charges, overcharges, or billing errors for digital product purchases.",
	alternates: {
		canonical: "https://clipmarts.com/refunds",
	},
};

const highlights = [
	{
		icon: CreditCard,
		title: "Duplicate Charges",
		description:
			"Charged twice for the same product? We'll verify and refund the extra payment.",
	},
	{
		icon: AlertTriangle,
		title: "Overcharges",
		description:
			"Charged more than the listed price? Contact us and we'll correct it immediately.",
	},
	{
		icon: Clock,
		title: "Fast Resolution",
		description:
			"Payment issues are resolved within 1-2 business days. Bank processing may take 5-10 days.",
	},
	{
		icon: Mail,
		title: "Easy Process",
		description:
			"Fill out the form below with your order email or Stripe session ID so we can locate the charge.",
	},
];

export default function RefundsPage() {
	return (
		<Container className="py-12 md:py-16">
			<div className="mx-auto max-w-3xl">
				<h1 className="text-3xl font-bold tracking-tighter md:text-5xl">
					Refund &amp; Payment Issues
				</h1>
				<p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
					All ClipMarts products are digital goods delivered instantly upon
					purchase. Refunds are available for billing errors, duplicate charges,
					and overcharges.
				</p>

				{/* Highlights grid */}
				<div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
					{highlights.map((item) => (
						<div
							key={item.title}
							className="rounded-xl border border-border p-5"
						>
							<div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-emerald-400/10">
								<item.icon className="size-5 text-emerald-600 dark:text-emerald-400" />
							</div>
							<h3 className="font-semibold">{item.title}</h3>
							<p className="mt-1 text-sm leading-relaxed text-muted-foreground">
								{item.description}
							</p>
						</div>
					))}
				</div>

				{/* Policy details */}
				<div className="mt-16 space-y-10">
					<Section title="Eligible for refund">
						<ul className="list-inside list-disc space-y-1 text-muted-foreground">
							<li>Duplicate charges for the same product</li>
							<li>
								Overcharges (amount charged exceeds the listed price)
							</li>
							<li>
								Billing errors or unauthorized charges on your account
							</li>
							<li>
								Product not delivered after a successful payment
							</li>
						</ul>
					</Section>

					<Section title="Not eligible for refund">
						<p>
							Because all products are digital files (YAML, Markdown, JSON) that
							are delivered instantly and cannot be &quot;returned,&quot; we are
							unable to offer refunds for:
						</p>
						<ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
							<li>Change of mind after downloading a product</li>
							<li>
								Products that work as described but don&apos;t fit your use case
							</li>
							<li>Free products (no payment was made)</li>
						</ul>
						<p>
							We encourage you to review the product description, preview code,
							and included file list carefully before purchasing.
						</p>
					</Section>

					<Section title="How it works">
						<ol className="list-inside list-decimal space-y-2 text-muted-foreground">
							<li>
								Fill out the form below — select &quot;Payment Issue&quot; or
								&quot;Refund Request&quot; as the reason
							</li>
							<li>
								Include your order email and Stripe session ID (or last 4 digits
								of your card) so we can locate the charge
							</li>
							<li>
								We&apos;ll verify the issue and process the refund within 1-2
								business days
							</li>
							<li>
								The refund is returned to your original payment method — bank
								processing typically takes 5-10 additional business days
							</li>
						</ol>
					</Section>
				</div>

				{/* Contact form */}
				<Separator className="mt-16" />

				<div className="mt-12">
					<h2 className="text-2xl font-bold tracking-tight">
						Report a Payment Issue
					</h2>
					<p className="mt-2 text-muted-foreground">
						Select &quot;Payment Issue&quot; or &quot;Refund Request&quot; as
						the reason. Including your order email or Stripe session ID helps us
						resolve your issue faster.
					</p>
					<div className="mt-8">
						<ContactForm />
					</div>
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
