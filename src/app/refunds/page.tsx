import { Clock, CreditCard, Mail, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
	title: "Refund Policy",
	description:
		"14-day no-questions-asked refund guarantee on all ClipMarts products. Learn about our refund process.",
	alternates: {
		canonical: "https://clipmarts.com/refunds",
	},
};

const highlights = [
	{
		icon: ShieldCheck,
		title: "14-Day Guarantee",
		description: "Full refund within 14 days of purchase, no questions asked.",
	},
	{
		icon: CreditCard,
		title: "Original Payment Method",
		description:
			"Refunds are returned to the card or payment method used at checkout.",
	},
	{
		icon: Clock,
		title: "Fast Processing",
		description:
			"Refund requests are processed within 1-2 business days. Bank processing may take 5-10 days.",
	},
	{
		icon: Mail,
		title: "Easy Process",
		description:
			"Just fill out the form below. Include your order email or Stripe session ID to speed things up.",
	},
];

export default function RefundsPage() {
	return (
		<Container className="py-12 md:py-16">
			<div className="mx-auto max-w-3xl">
				<h1 className="text-3xl font-bold tracking-tighter md:text-5xl">
					Refund Policy
				</h1>
				<p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
					Not happy with a purchase? We offer a 14-day, no-questions-asked
					refund on every paid product.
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
					<Section title="What's covered">
						<p>
							All paid products purchased on ClipMarts are eligible for a refund
							within 14 days of the original purchase date. This includes company
							templates, agent skills, CLAUDE.md configs, MCP bundles, and
							workflow recipes.
						</p>
					</Section>

					<Section title="What's not covered">
						<ul className="list-inside list-disc space-y-1 text-muted-foreground">
							<li>
								Free products (no payment was made, so no refund is applicable)
							</li>
							<li>Requests made more than 14 days after purchase</li>
							<li>
								Products that have been substantially modified and redistributed
							</li>
						</ul>
					</Section>

					<Section title="How it works">
						<ol className="list-inside list-decimal space-y-2 text-muted-foreground">
							<li>
								Fill out the refund request form below with your order details
							</li>
							<li>
								We&apos;ll verify your purchase and process the refund within
								1-2 business days
							</li>
							<li>
								The refund is returned to your original payment method — bank
								processing typically takes 5-10 additional business days
							</li>
						</ol>
					</Section>
				</div>

				{/* Refund request form */}
				<Separator className="mt-16" />

				<div className="mt-12">
					<h2 className="text-2xl font-bold tracking-tight">
						Request a Refund
					</h2>
					<p className="mt-2 text-muted-foreground">
						Select &quot;Refund Request&quot; as the reason and include your
						order email or Stripe session ID so we can find your purchase
						quickly.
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
