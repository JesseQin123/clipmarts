import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { getProducts } from "@/lib/products";
import { getTierCounts } from "@/lib/pricing";
import { generateFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
	title: "Pricing",
	description:
		"Simple, transparent pricing. Browse free and paid AI agent templates, skills, configs, MCP bundles, and workflow recipes.",
	alternates: {
		canonical: "https://clipmarts.com/pricing",
	},
};

const products = getProducts();
const tierCounts = getTierCounts(products.map((product) => product.price));

const tiers = [
	{
		name: "Free",
		price: "$0",
		description: "Evaluate the workflow and install a starter without procurement friction.",
		highlight: false,
		features: [
			"Open-source configs and starter recipes",
			"Good for trial installs and internal demos",
			"Useful before standardizing a wider rollout",
			"Basic setup guides",
		],
		cta: "Browse Free Products",
		href: "/browse",
		count: tierCounts.free,
	},
	{
		name: "Starter Skill",
		price: "$9",
		description: "Buy a single high-value behavior for one role, workflow, or specialist agent.",
		highlight: false,
		features: [
			"Focused skills and playbooks",
			"Best for founders and lean operators",
			"Fastest path to testing a role-specific package",
			"Detailed documentation",
		],
		cta: "Browse Starter Products",
		href: "/category/agent-skills",
		count: tierCounts.starter,
	},
	{
		name: "Operator Pack",
		price: "$29",
		description:
			"Higher-value skills and bundled systems for teams running repeatable workflows.",
		highlight: true,
		features: [
			"Higher-leverage skills and integration bundles",
			"Best for departments, agencies, and ops teams",
			"Strong fit for recurring business processes",
			"Setup scripts and implementation notes",
		],
		cta: "Browse Operator Packs",
		href: "/browse?priceRange=20-50",
		count: tierCounts.operator,
	},
	{
		name: "Company OS",
		price: "$79",
		description:
			"Full company templates with multi-agent teams ready to deploy for a specific vertical.",
		highlight: false,
		features: [
			"Multi-agent company template",
			"Industry-specific roles and workflows",
			"Best for operators replacing process headcount",
			"Deployment guide and business-ready structure",
		],
		cta: "Browse Company OS Packs",
		href: "/category/company-templates",
		count: tierCounts.company,
	},
];

const faqItems = [
	{
		question: "Are there subscriptions or recurring fees?",
		answer:
			"No. Every purchase is a one-time payment. You own the files forever with no recurring charges.",
	},
	{
		question: "Can I use products in commercial projects?",
		answer:
			"Yes. All purchased products include a commercial license. Use them in client work, internal tools, or your own products.",
	},
	{
		question: "What if there's a billing issue?",
		answer:
			"All products are digital goods delivered instantly. If you're charged twice, overcharged, or experience a billing error, contact us and we'll resolve it promptly.",
	},
	{
		question: "Do I need an account to purchase?",
		answer:
			"No account is required. Stripe handles payment securely, and you can download immediately after purchase. Creating an account lets you track your purchases.",
	},
];

export default function PricingPage() {
	const faqSchema = generateFAQSchema(faqItems);

	return (
		<Container className="py-16 md:py-24">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
			<div className="mx-auto max-w-3xl text-center">
				<h1 className="text-4xl font-bold tracking-tighter md:text-5xl">
					Simple, transparent pricing
				</h1>
				<p className="mt-4 text-lg text-muted-foreground">
					One-time purchases. No subscriptions. Own your files forever.
				</p>
			</div>

			<div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
				{tiers.map((tier) => (
					<div
						key={tier.name}
						className={`relative flex flex-col rounded-xl border p-6 ${
							tier.highlight
								? "border-emerald-500/50 shadow-[0_0_24px_rgba(52,211,153,0.08)]"
								: "border-border"
						}`}
					>
						{tier.highlight && (
							<span className="absolute -top-3 left-6 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-semibold text-white dark:bg-emerald-500">
								Popular
							</span>
						)}

						<div>
							<h3 className="text-lg font-semibold">{tier.name}</h3>
							<div className="mt-2 flex items-baseline gap-1">
								<span className="text-3xl font-bold tracking-tight">
									{tier.price}
								</span>
								<span className="text-sm text-muted-foreground">
									/ one-time
								</span>
							</div>
							<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
								{tier.description}
							</p>
							<p className="mt-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
								{tier.count} products available
							</p>
						</div>

						<ul className="mt-6 flex-1 space-y-3">
							{tier.features.map((feature) => (
								<li key={feature} className="flex items-start gap-2.5">
									<Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
									<span className="text-sm text-muted-foreground">
										{feature}
									</span>
								</li>
							))}
						</ul>

						<Link
							href={tier.href}
							className={`mt-8 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors active:scale-[0.98] ${
								tier.highlight
									? "bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400"
									: "border border-border bg-background text-foreground hover:bg-zinc-50 dark:hover:bg-white/5"
							}`}
						>
							{tier.cta}
						</Link>
					</div>
				))}
			</div>

			{/* FAQ */}
			<div className="mx-auto mt-24 max-w-2xl">
				<h2 className="text-center text-2xl font-bold tracking-tight">
					Pricing FAQ
				</h2>
				<div className="mt-8 divide-y divide-border">
					{faqItems.map((item) => (
						<div key={item.question} className="py-5">
							<h3 className="font-medium">{item.question}</h3>
							<p className="mt-2 text-sm leading-relaxed text-muted-foreground">
								{item.answer}
							</p>
						</div>
					))}
				</div>
			</div>
		</Container>
	);
}
