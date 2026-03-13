import { Check, ChevronDown, X } from "lucide-react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";
import { catalogStatLabels } from "@/data/catalog-stats";
import { generateFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
	title: "About",
	description:
		"Learn how ClipMarts works — a curated marketplace for AI agent company templates, skills, CLAUDE.md configs, MCP bundles, and workflow recipes for Paperclip.",
	alternates: {
		canonical: "https://clipmarts.com/about",
	},
};

const steps = [
	{
		number: "01",
		title: "Browse",
		body: `Pick from ${catalogStatLabels.productCount} curated products across ${catalogStatLabels.categoryCount} categories and ${catalogStatLabels.industryCount} industries. Company templates, skills, configs, bundles, and recipes.`,
	},
	{
		number: "02",
		title: "Buy or Download",
		body: "Free products download instantly. Paid products use secure Stripe checkout -- no account needed.",
	},
	{
		number: "03",
		title: "Deploy",
		body: "Drop the files into your project. Follow the setup guide. You're running in under five minutes.",
	},
];

const benefits = [
	"Every product hand-reviewed",
	"Real configs, not boilerplate",
	"Setup guides included",
	"Stripe-secured payments",
	"No account required",
];

const drawbacks = [
	"Scraped registries with 13%+ security issues",
	"Abandoned packages with no docs",
	"Copy-pasting from random GitHub gists",
	"Hours of configuration trial-and-error",
];

const faqItems = [
	{
		question: "What is Paperclip?",
		answer:
			'Paperclip (paperclip.ing) is an open-source orchestration platform for running teams of AI agents as employees -- a "zero-human company" framework with 16.8K GitHub stars.',
	},
	{
		question: "Is ClipMarts affiliated with Paperclip?",
		answer:
			"No. ClipMarts is an independent, third-party marketplace. We are not affiliated with Paperclip, OpenClaw, or Anthropic.",
	},
	{
		question: "How do I install a product?",
		answer:
			"Each product includes a README with specific instructions. Generally: download the files, copy them into your project directory, and follow the quick-start guide.",
	},
	{
		question: "Can I get a refund?",
		answer:
			"All products are digital goods delivered instantly, so refunds are available for billing errors, duplicate charges, and overcharges. Visit our Refund & Payment Issues page to submit a request.",
	},
	{
		question: "Can I customize the templates?",
		answer:
			"Absolutely. Every config file is plain text -- YAML, Markdown, or JSON. Modify agents, skills, workflows, and settings to fit your use case.",
	},
	{
		question: "How are products tested?",
		answer:
			"Each product is deployed in a test environment, verified against its documented use case, and checked for security issues before listing.",
	},
];

export default function AboutPage() {
	const faqSchema = generateFAQSchema(faqItems);

	return (
		<Container className="py-12 md:py-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
			<div className="space-y-24">
				{/* Section 1: What is ClipMarts? */}
				<section>
					<h1 className="text-3xl font-bold tracking-tighter md:text-5xl">
						What is ClipMarts?
					</h1>
					<p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-muted-foreground">
						ClipMarts is a curated marketplace for AI agent infrastructure. We
						sell production-ready company templates for Paperclip, agent skills,
						CLAUDE.md configurations, MCP server bundles, and workflow recipes.
						Everything is tested, documented, and ready to deploy.
					</p>
					<p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-muted-foreground">
						The official Paperclip marketplace is marked &quot;coming
						soon.&quot; We built what they haven&apos;t shipped yet — and made
						it better.
					</p>
				</section>

				{/* Section 2: How It Works */}
				<section>
					<h2 className="text-3xl font-bold tracking-tighter md:text-5xl">
						How It Works
					</h2>
					<div className="mt-10">
						{steps.map((step, index) => (
							<div
								key={step.number}
								className={`grid grid-cols-1 items-start gap-6 py-8 md:grid-cols-[100px_1fr] ${
									index < steps.length - 1
										? "border-b border-zinc-100 dark:border-white/5"
										: ""
								}`}
							>
								<span className="text-6xl font-bold text-emerald-600/20 dark:text-emerald-400/20">
									{step.number}
								</span>
								<div>
									<h3 className="text-xl font-semibold">{step.title}</h3>
									<p className="mt-2 max-w-[55ch] text-muted-foreground">
										{step.body}
									</p>
								</div>
							</div>
						))}
					</div>
				</section>

				{/* Section 3: Why ClipMarts? */}
				<section>
					<h2 className="text-3xl font-bold tracking-tighter md:text-5xl">
						Why ClipMarts?
					</h2>
					<div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
						<div>
							<h3 className="text-lg font-semibold">What you get</h3>
							<ul className="mt-4 space-y-3">
								{benefits.map((item) => (
									<li key={item} className="flex items-start gap-3">
										<Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
										<span className="text-muted-foreground">{item}</span>
									</li>
								))}
							</ul>
						</div>
						<div>
							<h3 className="text-lg font-semibold">What you avoid</h3>
							<ul className="mt-4 space-y-3">
								{drawbacks.map((item) => (
									<li key={item} className="flex items-start gap-3">
										<X className="mt-0.5 size-4 shrink-0 text-red-600 dark:text-red-400" />
										<span className="text-muted-foreground">{item}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</section>

				{/* Section 4: FAQ */}
				<section id="faq">
					<h2 className="text-2xl font-bold tracking-tight">
						Frequently Asked Questions
					</h2>
					<div className="mt-8">
						{faqItems.map((item) => (
							<details
								key={item.question}
								className="group border-b border-zinc-100 dark:border-white/5"
							>
								<summary className="flex cursor-pointer list-none items-center justify-between py-4 text-base font-medium transition-colors hover:text-emerald-600 dark:hover:text-emerald-400 [&::-webkit-details-marker]:hidden">
									{item.question}
									<ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
								</summary>
								<p className="pb-4 leading-relaxed text-muted-foreground">
									{item.answer}
								</p>
							</details>
						))}
					</div>
				</section>

				{/* Section 5: Disclaimer */}
				<section>
					<Separator />
					<p className="mt-8 text-xs text-muted-foreground">
						ClipMarts is not affiliated with, endorsed by, or connected to
						Paperclip, OpenClaw, Anthropic, or any AI platform vendor. Product
						names and trademarks belong to their respective owners. All products
						sold on ClipMarts are independently created and curated.
					</p>
				</section>
			</div>
		</Container>
	);
}
