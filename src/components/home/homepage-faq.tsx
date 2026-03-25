import { AnimatedFAQ } from "@/components/shared/animated-faq";

const faqItems = [
	{
		question: "What is a Paperclip company template?",
		answer: "A Paperclip company template is a pre-built CLAUDE.md configuration file that defines an entire AI-powered business operation — including org structure, agent roles, workflows, and tool integrations. Instead of writing everything from scratch, you import a template and have a working AI team in minutes.",
	},
	{
		question: "How do I import a template into Paperclip?",
		answer: "After purchase, you receive a download link containing the template package. Use the Paperclip CLI command 'paperclipai company import --from ./template' to import it into your workspace. The Getting Started guide on each product page has step-by-step instructions.",
	},
	{
		question: "What's included in a template package?",
		answer: "Each template package includes: a CLAUDE.md company configuration file, agent role definitions, workflow recipes, MCP server configurations (where applicable), and a README with setup instructions and example outputs.",
	},
	{
		question: "Can I customize a template after importing?",
		answer: "Yes. Templates are designed as starting points. After importing, you can modify agent roles, add or remove workflows, adjust configurations, and tailor everything to your specific business needs through Paperclip's interface or by editing the CLAUDE.md file directly.",
	},
	{
		question: "Is ClipMarts affiliated with Paperclip?",
		answer: "No. ClipMarts is an independent third-party marketplace. We are not affiliated with Paperclip, OpenClaw, or Anthropic. We build and curate templates that are compatible with the Paperclip platform.",
	},
];

export function HomepageFAQ() {
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqItems.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.answer,
			},
		})),
	};

	return (
		<section className="border-t border-border bg-background py-16 md:py-24">
			<div className="mx-auto max-w-3xl px-4">
				<h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">
					Frequently Asked Questions
				</h2>
				<AnimatedFAQ items={faqItems} />
			</div>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
		</section>
	);
}
