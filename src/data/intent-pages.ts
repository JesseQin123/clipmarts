export interface IntentPage {
	slug: string;
	shortTitle: string;
	title: string;
	description: string;
	eyebrow: string;
	intro: string;
	idealFor: string[];
	outcomes: string[];
	buyingTips: string[];
	recommendedSlugs: string[];
	primaryCta: {
		label: string;
		href: string;
	};
	secondaryCta: {
		label: string;
		href: string;
	};
	faq: Array<{
		question: string;
		answer: string;
	}>;
}

export const intentPages: IntentPage[] = [
	{
		slug: "paperclip-skills",
		shortTitle: "Paperclip Skills",
		title: "Paperclip skills that make agents useful on day one",
		description:
			"Buy focused Paperclip skills for sales, recruiting, analytics, compliance, and growth work. Start with a single capability before you buy a full AI company.",
		eyebrow: "Paperclip buyer guide",
		intro:
			"Start here if you already understand the job you need done. A skill is the fastest way to teach one Paperclip agent how to handle a specific workflow without designing a whole company from scratch.",
		idealFor: [
			"teams already running Paperclip",
			"founders replacing one repeated job first",
			"buyers testing one function before buying a full template",
		],
		outcomes: [
			"add a concrete capability without rebuilding your full org chart",
			"standardize repeated work instead of relying on ad-hoc prompting",
			"turn one agent into a usable operator in minutes",
		],
		buyingTips: [
			"Buy a skill first when the work is narrow, repeated, and owned by a single role.",
			"Move up to a company template when you need multiple agents coordinating handoffs.",
			"Use skills to upgrade existing companies that already have the right structure but weak execution.",
		],
		recommendedSlugs: [
			"ai-engineer",
			"analytics-reporter",
			"app-store-optimizer",
			"compliance-auditor",
			"outbound-strategist",
			"recruitment-specialist",
		],
		primaryCta: {
			label: "Browse all agent skills",
			href: "/category/agent-skills",
		},
		secondaryCta: {
			label: "See company templates",
			href: "/paperclip-company-templates",
		},
		faq: [
			{
				question: "What is a Paperclip skill?",
				answer:
					"A Paperclip skill is a packaged instruction set that teaches one agent how to perform a specific workflow consistently. It is the fastest unit you can buy when you want one role to become useful quickly.",
			},
			{
				question: "Should I buy a skill or a company template first?",
				answer:
					"Buy a skill first when you only need one job covered, like outbound, recruiting, or analytics. Buy a company template when you need multiple roles and handoffs packaged together.",
			},
			{
				question: "Can I use these skills inside my own Paperclip company?",
				answer:
					"Yes. Skills are designed to plug into your existing Paperclip setup, so you can upgrade an internal company without replacing the full structure.",
			},
		],
	},
	{
		slug: "paperclip-company-templates",
		shortTitle: "Company Templates",
		title: "Paperclip company templates for buyers who want the whole operating system",
		description:
			"Buy complete Paperclip company templates for sales, recruiting, ecommerce, finance, and post-sale operations. Start with a full agent team instead of a blank project.",
		eyebrow: "Paperclip company templates",
		intro:
			"Company templates are the right starting point when you do not want to architect the org chart yourself. Each package gives you the roles, workflows, and basic operating structure for a commercial function that companies already pay real headcount to run.",
		idealFor: [
			"buyers who want a ready-made AI team, not loose prompts",
			"operators replacing a whole department or pod",
			"agencies packaging repeatable service delivery",
		],
		outcomes: [
			"launch a sellable AI company faster than building from scratch",
			"buy proven role coverage instead of guessing at the org design",
			"move from blank setup to deployable workflow in one step",
		],
		buyingTips: [
			"Choose a company template when work crosses multiple roles like sourcing, reporting, handoff, and review.",
			"Pick the template closest to the department budget you already understand, such as sales, finance, or ecommerce ops.",
			"Use skills afterward to deepen specialty work inside the company you bought.",
		],
		recommendedSlugs: [
			"sales-pipeline-hq",
			"saas-demand-gen-studio",
			"recruiting-search-firm",
			"ecommerce-ops",
			"finance-back-office",
			"customer-success-hub",
		],
		primaryCta: {
			label: "Browse company templates",
			href: "/category/company-templates",
		},
		secondaryCta: {
			label: "Browse the marketplace",
			href: "/browse",
		},
		faq: [
			{
				question: "What comes inside a Paperclip company template?",
				answer:
					"Company templates bundle the company manifest, role prompts, workflows, and package-level instructions needed to stand up a working Paperclip company around one business function.",
			},
			{
				question: "Who should buy a full company template?",
				answer:
					"Teams should buy a company template when they want to replace or augment a whole operating pod, such as a sales team, finance back office, recruiting desk, or ecommerce ops function.",
			},
			{
				question: "Can I customize the team after purchase?",
				answer:
					"Yes. Templates are editable. You can swap skills, add tools, remove roles, and adapt the workflow to your market or internal process.",
			},
		],
	},
	{
		slug: "paperclip-sales-agents",
		shortTitle: "Sales Agents",
		title: "Paperclip sales agents for pipeline coverage, outbound, and deal support",
		description:
			"Buy Paperclip sales agents and team templates for pipeline management, outbound prospecting, technical deal support, and sales ops. Good for B2B teams that need revenue leverage fast.",
		eyebrow: "Sales AI team",
		intro:
			"Sales is one of the easiest commercial functions to package because buyers already understand pipeline, follow-up, qualification, and reporting. This page collects the Paperclip products that map closest to those revenue jobs.",
		idealFor: [
			"founder-led sales teams",
			"B2B operators adding outbound capacity",
			"agencies packaging lead gen and pipeline support",
		],
		outcomes: [
			"keep pipeline coverage tighter without adding coordinator headcount",
			"speed up follow-up, qualification, and buyer-facing prep",
			"package revenue work in a form clients can buy immediately",
		],
		buyingTips: [
			"Start with a company template when you need end-to-end pipeline motion.",
			"Add skills like outbound and sales engineering when your deal cycle needs deeper specialization.",
			"Pair sales configs and MCP bundles with templates when you need cleaner tool access and team conventions.",
		],
		recommendedSlugs: [
			"sales-pipeline-hq",
			"saas-demand-gen-studio",
			"sales-mcp-bundle",
			"sales-config",
			"outbound-strategist",
			"sales-engineer",
		],
		primaryCta: {
			label: "Browse sales products",
			href: "/browse?industry=sales",
		},
		secondaryCta: {
			label: "See company templates",
			href: "/paperclip-company-templates",
		},
		faq: [
			{
				question: "What should I buy first for a Paperclip sales team?",
				answer:
					"Most buyers should start with a full company template such as Sales Pipeline HQ or SaaS Demand Gen Studio. That gives you the role structure first, then you can add specialized sales skills afterward.",
			},
			{
				question: "Are these only for internal sales teams?",
				answer:
					"No. These products also fit agencies, consultants, and operators who want to sell a packaged sales service to clients.",
			},
			{
				question: "Can Paperclip sales agents replace my CRM?",
				answer:
					"No. They work best as execution and workflow layers on top of your CRM, not as a database replacement.",
			},
		],
	},
	{
		slug: "paperclip-recruiting-agents",
		shortTitle: "Recruiting Agents",
		title: "Paperclip recruiting agents for sourcing, candidate screening, and hiring ops",
		description:
			"Buy Paperclip recruiting agents and recruiting company templates for sourcing, screening, outreach, interview coordination, and hiring operations.",
		eyebrow: "Recruiting AI team",
		intro:
			"Recruiting is a strong buyer category because the work is operational, repetitive, and already broken into clear stages. These products package the sourcing, scoring, and coordination work that eats recruiter time every week.",
		idealFor: [
			"search firms and recruiting agencies",
			"internal talent teams with hiring volume",
			"operators selling hiring support as a service",
		],
		outcomes: [
			"build candidate shortlists faster",
			"keep outreach and screening more consistent",
			"reduce recruiter time spent on repetitive coordination",
		],
		buyingTips: [
			"Pick Recruiting Search Firm when you want a client-facing recruiting desk.",
			"Pick HR Recruiting Engine when you need a broader internal hiring workflow with onboarding.",
			"Use recruiting skills and HR bundles to sharpen specific parts of the funnel after the main team is in place.",
		],
		recommendedSlugs: [
			"recruiting-search-firm",
			"hr-recruiting-engine",
			"recruitment-specialist",
			"hr-mcp-bundle",
			"linkedin-content-creator",
			"analytics-reporter",
		],
		primaryCta: {
			label: "Browse recruiting products",
			href: "/browse?industry=hr",
		},
		secondaryCta: {
			label: "See Paperclip skills",
			href: "/paperclip-skills",
		},
		faq: [
			{
				question: "What is the difference between Recruiting Search Firm and HR Recruiting Engine?",
				answer:
					"Recruiting Search Firm is better for agency-style candidate sourcing and shortlist delivery. HR Recruiting Engine is better for internal hiring flows that include interview scheduling, offers, and onboarding.",
			},
			{
				question: "Can I use these recruiting agents with my ATS?",
				answer:
					"Yes, that is the point of pairing them with the HR MCP bundle. The products are designed to work with tools like Greenhouse and BambooHR instead of forcing a brand-new system.",
			},
			{
				question: "Why is recruiting a good category to sell?",
				answer:
					"Because recruiters and hiring managers already think in pipelines, SLAs, and shortlist speed. The value story is obvious before they ever read the technical details.",
			},
		],
	},
	{
		slug: "paperclip-ecommerce-ops",
		shortTitle: "Ecommerce Ops",
		title: "Paperclip ecommerce ops packages for listings, support, and cross-border growth",
		description:
			"Buy Paperclip ecommerce ops templates, skills, and tool bundles for catalog launches, listing optimization, customer support, and cross-border operations.",
		eyebrow: "Ecommerce AI operations",
		intro:
			"Ecommerce buyers spend money when a package helps them prevent stockouts, ship cleaner listings, answer customers faster, or expand into new channels without chaos. This page collects the products that align with those commercial pain points.",
		idealFor: [
			"Shopify brands and marketplace sellers",
			"cross-border ecommerce operators",
			"service firms packaging ecommerce support",
		],
		outcomes: [
			"reduce catalog and support chaos across channels",
			"improve listing quality and localization speed",
			"give operators a clearer playbook for daily ecommerce execution",
		],
		buyingTips: [
			"Choose Ecommerce Ops if you want the broadest day-to-day operating template.",
			"Add Cross-Border Ecommerce Desk or China Social Commerce Studio when expansion and localization are part of the sale.",
			"Use the ecommerce config and MCP bundle to make the rest of the stack easier to deploy and maintain.",
		],
		recommendedSlugs: [
			"ecommerce-ops",
			"cross-border-ecommerce-desk",
			"china-social-commerce-studio",
			"ecommerce-listing-optimizer",
			"ecommerce-config",
			"ecommerce-mcp-bundle",
		],
		primaryCta: {
			label: "Browse ecommerce products",
			href: "/browse?industry=ecommerce",
		},
		secondaryCta: {
			label: "See company templates",
			href: "/paperclip-company-templates",
		},
		faq: [
			{
				question: "What should an ecommerce buyer start with?",
				answer:
					"Most ecommerce buyers should start with Ecommerce Ops for the broad operating layer, then add Cross-Border Ecommerce Desk, China Social Commerce Studio, or focused listing skills as the business matures.",
			},
			{
				question: "Are these only for large ecommerce teams?",
				answer:
					"No. They are especially valuable for lean teams because the package replaces coordination work that founders or operators usually end up doing themselves.",
			},
			{
				question: "Can I sell these as a service to clients?",
				answer:
					"Yes. Ecommerce is one of the clearest service packaging categories because buyers already pay for catalog, support, channel, and localization help.",
			},
		],
	},
];

	{
		slug: "paperclip-cliphub-alternative",
		shortTitle: "Cliphub Alternative",
		title: "ClipMarts — The Third-Party Paperclip Cliphub Alternative",
		description:
			"Looking for Paperclip Cliphub skills and company templates? ClipMarts is the largest third-party marketplace with 247+ products, broader industry coverage, and competitive pricing.",
		eyebrow: "Cliphub alternative",
		intro:
			"Paperclip's official marketplace Cliphub is currently \"Coming Soon\" with 6 template previews. ClipMarts is already live with 247+ products across 14 industries. If you need Paperclip skills and company templates today, ClipMarts is the only marketplace where you can buy and deploy them right now.",
		idealFor: [
			"Paperclip users looking for skills not yet on Cliphub",
			"buyers who want third-party variety and competitive pricing",
			"teams that need industry-specific templates (China ecommerce, recruiting, finance ops)",
		],
		outcomes: [
			"access 247+ products across 14 industries",
			"find specialized skills and templates not available on the official Cliphub",
			"import skills directly into Paperclip with one command",
		],
		buyingTips: [
			"ClipMarts products use the same SKILL.md format as Cliphub — they work in any Paperclip instance.",
			"Use `paperclip skill import clipmarts:<slug>` to install any skill from ClipMarts into your Paperclip company.",
			"Free products are available to test compatibility before purchasing paid tiers.",
		],
		recommendedSlugs: [
			"sales-pipeline-hq",
			"recruiting-search-firm",
			"ecommerce-ops",
			"ai-engineer",
			"compliance-auditor",
			"finance-back-office",
		],
		primaryCta: {
			label: "Browse the full marketplace",
			href: "/browse",
		},
		secondaryCta: {
			label: "See company templates",
			href: "/paperclip-company-templates",
		},
		faq: [
			{
				question: "What is the difference between Cliphub and ClipMarts?",
				answer:
					"Cliphub is Paperclip's official first-party marketplace, currently in 'Coming Soon' status with 6 template previews. ClipMarts is an independent third-party marketplace that is already live with 247+ products across 14 industries. Both use the same SKILL.md format and are fully compatible with Paperclip.",
			},
			{
				question: "Can I use ClipMarts skills inside Paperclip?",
				answer:
					"Yes. ClipMarts skills use the standard SKILL.md format that Paperclip expects. You can import them with `paperclip skill import clipmarts:<slug>` or copy the SKILL.md file directly.",
			},
			{
				question: "Is ClipMarts affiliated with Paperclip?",
				answer:
					"No. ClipMarts is an independent third-party marketplace. It is not affiliated with Paperclip, OpenClaw, or Anthropic.",
			},
			{
				question: "Why would I buy from ClipMarts instead of Cliphub?",
				answer:
					"Cliphub is not yet available. ClipMarts is live now with 247+ products, broader industry coverage, specialized templates (China social commerce, recruiting search firms, cross-border ecommerce), and a free tier for testing before you buy.",
			},
		],
	},
];

export const intentPagesBySlug = Object.fromEntries(
	intentPages.map((page) => [page.slug, page]),
) as Record<string, IntentPage>;
