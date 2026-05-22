import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PricingTiers } from "@/components/pricing/pricing-tiers";
import { AnimatedFAQ } from "@/components/shared/animated-faq";
import { isFreeTemplateDownloadMode } from "@/lib/free-template-mode";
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
const freeTemplateMode = isFreeTemplateDownloadMode();
const companyTemplateCount = products.filter(
	(product) => product.category === "company-templates",
).length;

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
		name: freeTemplateMode ? "Company Templates" : "Company OS",
		price: freeTemplateMode ? "$0" : "$79",
		description: freeTemplateMode
			? "Company templates are free during the relaunch while the harness proof system rolls out."
			: "Full company templates with multi-agent teams ready to deploy for a specific vertical.",
		highlight: false,
		features: [
			"Multi-agent company template",
			"Industry-specific roles and workflows",
			"Best for operators replacing process headcount",
			"Deployment guide and business-ready structure",
		],
		cta: freeTemplateMode
			? "Browse Free Company Templates"
			: "Browse Company OS Packs",
		href: "/category/company-templates",
		count: freeTemplateMode ? companyTemplateCount : tierCounts.company,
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

			<PricingTiers tiers={tiers} />

			<div className="mx-auto mt-24 max-w-2xl">
				<h2 className="text-center text-2xl font-bold tracking-tight">
					Pricing FAQ
				</h2>
				<div className="mt-8">
					<AnimatedFAQ items={faqItems} />
				</div>
			</div>
		</Container>
	);
}
