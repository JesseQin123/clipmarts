import type { Product } from "@/types/product";

type ProductSalesProfile = Pick<
	Product,
	| "slug"
	| "salesPriority"
	| "idealFor"
	| "outcomes"
	| "deliverables"
	| "whyBuy"
>;

export const productSalesProfiles: ProductSalesProfile[] = [
	{
		slug: "dev-shop",
		salesPriority: 100,
		idealFor: ["SaaS teams", "product studios", "technical founders"],
		outcomes: ["ship backlog faster", "standardize code review", "reduce delivery bottlenecks"],
		deliverables: ["company manifest", "coder agents", "PR and deploy workflow"],
		whyBuy:
			"Teams buy this when they want a ready-made AI delivery pod instead of spending weeks inventing their own engineering org chart.",
	},
	{
		slug: "sales-pipeline-hq",
		salesPriority: 98,
		idealFor: ["B2B sales teams", "founder-led sales", "agencies selling retainers"],
		outcomes: ["cleaner pipeline coverage", "faster follow-up", "better lead qualification"],
		deliverables: ["lead scoring agents", "outreach workflows", "pipeline reporting"],
		whyBuy:
			"Sales leaders buy this because it maps directly to revenue work they already pay humans to do every week.",
	},
	{
		slug: "healthcare-clinic-ops",
		salesPriority: 97,
		idealFor: ["private clinics", "specialty practices", "healthcare operators"],
		outcomes: ["reduce admin load", "tighten visit workflows", "improve compliance coverage"],
		deliverables: ["patient ops agents", "billing workflows", "compliance routines"],
		whyBuy:
			"Healthcare buyers need something operational and concrete; this package sells because it bundles the exact back-office motions clinics struggle to staff.",
	},
	{
		slug: "finance-back-office",
		salesPriority: 96,
		idealFor: ["startup finance teams", "fractional CFO firms", "operator-led businesses"],
		outcomes: ["faster monthly close", "cleaner reconciliation", "better cash visibility"],
		deliverables: ["invoice and reconciliation agents", "forecasting workflows", "finance manager playbook"],
		whyBuy:
			"Finance buyers do not want experiments. They want fewer manual handoffs and better controls, which is exactly how this package is positioned.",
	},
	{
		slug: "ecommerce-ops",
		salesPriority: 95,
		idealFor: ["Shopify brands", "marketplace sellers", "ecommerce operators"],
		outcomes: ["speed up fulfillment decisions", "control inventory risk", "improve support responsiveness"],
		deliverables: ["support and inventory agents", "order workflows", "daily ops reporting"],
		whyBuy:
			"It sells because ecommerce owners instantly understand the cost of late replies, stockouts, and refund chaos.",
	},
	{
		slug: "legal-ops-center",
		salesPriority: 94,
		idealFor: ["legal ops teams", "contract-heavy businesses", "compliance-led organizations"],
		outcomes: ["shorten review cycles", "surface risk earlier", "keep audit trails tighter"],
		deliverables: ["contract review agents", "compliance workflows", "deadline tracking"],
		whyBuy:
			"Legal work is expensive and repetitive. This package has a clear replacement story for low-leverage review labor.",
	},
	{
		slug: "data-analytics-bureau",
		salesPriority: 93,
		idealFor: ["ops teams", "analytics consultancies", "SaaS teams with warehouse data"],
		outcomes: ["clean reporting cadence", "faster anomaly detection", "more repeatable dashboard work"],
		deliverables: ["collector and query agents", "insight workflows", "monitoring routines"],
		whyBuy:
			"Analytics teams buy when the package clearly turns messy recurring requests into a standard operating system.",
	},
	{
		slug: "customer-success-hub",
		salesPriority: 92,
		idealFor: ["B2B SaaS CS teams", "post-sale revenue orgs", "renewal-focused operators"],
		outcomes: ["spot churn sooner", "run renewal prep faster", "systematize health reviews"],
		deliverables: ["health scoring agents", "renewal workflows", "feedback loops"],
		whyBuy:
			"This one sells on retention economics: buyers already know a saved renewal is worth far more than the package price.",
	},
	{
		slug: "saas-demand-gen-studio",
		salesPriority: 99,
		idealFor: ["B2B SaaS founders", "lean marketing teams", "pipeline-focused agencies"],
		outcomes: ["compound organic and paid demand", "tighten founder-led content", "push more qualified pipeline"],
		deliverables: ["SEO and paid media roles", "outbound coordination", "weekly pipeline review"],
		whyBuy:
			"It has strong commercial pull because it speaks directly to pipeline creation instead of generic 'marketing automation'.",
	},
	{
		slug: "china-social-commerce-studio",
		salesPriority: 91,
		idealFor: ["cross-border brands", "China market operators", "social-commerce teams"],
		outcomes: ["launch faster in local channels", "reduce localization guesswork", "connect content to conversion"],
		deliverables: ["Douyin and Xiaohongshu roles", "private-domain ops", "campaign workflow"],
		whyBuy:
			"International brands pay for local-market fluency. This package productizes that need in a way buyers can immediately value.",
	},
	{
		slug: "recruiting-search-firm",
		salesPriority: 90,
		idealFor: ["recruiting agencies", "search firms", "high-volume hiring teams"],
		outcomes: ["produce candidate shortlists faster", "keep outreach consistent", "reduce coordinator drag"],
		deliverables: ["recruiting and outreach roles", "shortlist workflow", "analytics loop"],
		whyBuy:
			"Recruiting buyers already think in placements, pipelines, and SLAs, which makes this one easy to sell as capacity expansion.",
	},
	{
		slug: "fintech-back-office-grid",
		salesPriority: 95,
		idealFor: ["startup finance ops", "agencies with payment volume", "back-office teams under pressure"],
		outcomes: ["move payables faster", "improve weekly finance reporting", "tighten control coverage"],
		deliverables: ["AP agent", "runway reporting", "close workflow"],
		whyBuy:
			"Back-office buyers convert when the package removes spreadsheet debt and manual payment routing.",
	},
	{
		slug: "compliance-review-bureau",
		salesPriority: 89,
		idealFor: ["regulated teams", "legal reviewers", "healthcare and fintech operators"],
		outcomes: ["reduce review backlog", "standardize signoff", "create cleaner approval records"],
		deliverables: ["compliance roles", "document generator", "review-to-signoff workflow"],
		whyBuy:
			"It sells well where a single missed policy check is more expensive than the full package.",
	},
	{
		slug: "logistics-control-tower",
		salesPriority: 88,
		idealFor: ["logistics operators", "supply-chain teams", "fulfillment groups"],
		outcomes: ["surface exceptions early", "tighten dispatch reporting", "coordinate follow-up faster"],
		deliverables: ["supply-chain roles", "exception standup workflow", "exec reporting"],
		whyBuy:
			"Operators buy this when they need visibility and escalation discipline more than another dashboard.",
	},
	{
		slug: "podcast-media-network",
		salesPriority: 84,
		idealFor: ["creator brands", "podcast operators", "content studios"],
		outcomes: ["repurpose each episode harder", "ship clips and posts faster", "run a cleaner media cadence"],
		deliverables: ["podcast strategist", "short-form editing support", "episode distribution workflow"],
		whyBuy:
			"Media buyers respond to concrete throughput gains. This package makes every episode worth more output.",
	},
	{
		slug: "app-growth-lab",
		salesPriority: 90,
		idealFor: ["mobile app studios", "growth teams", "consumer subscription apps"],
		outcomes: ["improve store conversion", "run paid tests faster", "connect growth work to retention"],
		deliverables: ["ASO role", "creative testing role", "weekly growth workflow"],
		whyBuy:
			"Mobile growth teams buy when one package covers acquisition, conversion, and lifecycle feedback in one loop.",
	},
	{
		slug: "government-proposal-cell",
		salesPriority: 87,
		idealFor: ["public-sector vendors", "systems integrators", "proposal teams"],
		outcomes: ["respond to RFPs faster", "reduce compliance misses", "package executive briefs cleanly"],
		deliverables: ["presales consultant", "proposal strategist", "RFP response workflow"],
		whyBuy:
			"It has strong enterprise appeal because missing one bid requirement can kill a contract before the work starts.",
	},
	{
		slug: "cross-border-ecommerce-desk",
		salesPriority: 86,
		idealFor: ["marketplace sellers", "global ecommerce teams", "international growth operators"],
		outcomes: ["localize catalog launches", "align paid acquisition", "reduce cross-channel chaos"],
		deliverables: ["cross-border roles", "catalog expansion workflow", "channel reporting"],
		whyBuy:
			"Cross-border growth is messy and expensive. This package sells as a way to avoid fragmented execution.",
	},
	{
		slug: "developer-relations-engine",
		salesPriority: 85,
		idealFor: ["developer tool startups", "platform teams", "API companies"],
		outcomes: ["ship clearer launches", "improve adoption assets", "run stronger community distribution"],
		deliverables: ["devrel roles", "docs support", "launch-week workflow"],
		whyBuy:
			"Developer-facing companies buy when content, docs, and launch coordination can be packaged as one repeatable motion.",
	},
	{
		slug: "spatial-product-studio",
		salesPriority: 83,
		idealFor: ["XR studios", "innovation teams", "prototype-heavy agencies"],
		outcomes: ["move immersive prototypes faster", "clarify interface decisions", "package demos for clients"],
		deliverables: ["XR roles", "prototype sprint workflow", "technical prototype structure"],
		whyBuy:
			"This is a premium niche offer: fewer buyers, but much higher willingness to pay when the work is specialized.",
	},
	{
		slug: "accounts-payable-agent",
		salesPriority: 90,
		idealFor: ["finance ops teams", "fractional CFO firms", "service businesses with vendor volume"],
		outcomes: ["reduce duplicate payment risk", "speed up vendor payouts", "keep a cleaner audit trail"],
		deliverables: ["payment safety logic", "rail selection rules", "AP reporting behavior"],
		whyBuy:
			"High-intent finance buyers understand this immediately: fewer errors and faster payables with better controls.",
	},
	{
		slug: "linkedin-content-creator",
		salesPriority: 88,
		idealFor: ["founders", "executives", "B2B service firms"],
		outcomes: ["publish sharper thought leadership", "create more inbound signal", "improve executive brand consistency"],
		deliverables: ["post hooks", "content calendar logic", "profile optimization guidance"],
		whyBuy:
			"It is highly sellable because buyers can connect it directly to inbound attention, recruiting, and demand generation.",
	},
	{
		slug: "recruitment-specialist",
		salesPriority: 87,
		idealFor: ["recruiters", "talent teams", "agencies hiring at speed"],
		outcomes: ["source faster", "score candidates more consistently", "move hiring managers to action sooner"],
		deliverables: ["candidate evaluation logic", "outreach support", "shortlist packaging"],
		whyBuy:
			"Recruiting teams buy this to compress coordination and sourcing work that usually burns expensive recruiter time.",
	},
	{
		slug: "supply-chain-strategist",
		salesPriority: 86,
		idealFor: ["operations leaders", "logistics teams", "inventory-heavy businesses"],
		outcomes: ["improve planning visibility", "surface bottlenecks earlier", "package supplier actions faster"],
		deliverables: ["planning routines", "exception analysis", "reporting structure"],
		whyBuy:
			"Supply-chain pain is operational and expensive, which makes this skill easier to justify commercially than generic ops advice.",
	},
	{
		slug: "government-digital-presales-consultant",
		salesPriority: 84,
		idealFor: ["government contractors", "public-sector sales teams", "proposal desks"],
		outcomes: ["qualify bids faster", "improve response completeness", "translate capabilities into buyer language"],
		deliverables: ["bid qualification logic", "response framing", "executive packaging"],
		whyBuy:
			"Public-sector teams spend heavily on proposal discipline. This skill productizes that high-value work.",
	},
	{
		slug: "app-store-optimizer",
		salesPriority: 85,
		idealFor: ["mobile growth teams", "app founders", "consumer app marketers"],
		outcomes: ["lift store conversion", "test metadata changes faster", "tie ASO work to release cadence"],
		deliverables: ["listing optimization logic", "keyword framing", "creative test guidance"],
		whyBuy:
			"It is easy to sell because one small improvement in store conversion can pay back the product instantly.",
	},
	{
		slug: "sales-engineer",
		salesPriority: 83,
		idealFor: ["technical sales teams", "B2B SaaS AEs", "solution consulting groups"],
		outcomes: ["sharpen technical discovery", "improve proof-of-value packaging", "reduce late-stage deal drag"],
		deliverables: ["technical qualification support", "solution framing", "buyer-facing collateral logic"],
		whyBuy:
			"It sells because sales engineering is expensive talent and buyers want reusable technical deal leverage.",
	},
	{
		slug: "account-strategist",
		salesPriority: 82,
		idealFor: ["customer success leaders", "account managers", "post-sale revenue teams"],
		outcomes: ["improve expansion planning", "run better QBRs", "reduce single-threaded accounts"],
		deliverables: ["stakeholder mapping", "expansion playbooks", "retention framing"],
		whyBuy:
			"Post-sale revenue is one of the cleanest AI packaging stories because the value ties directly to net retention.",
	},
	{
		slug: "compliance-auditor",
		salesPriority: 81,
		idealFor: ["regulated operators", "compliance teams", "founders in high-risk categories"],
		outcomes: ["catch policy gaps earlier", "document decisions cleanly", "reduce review variance"],
		deliverables: ["audit logic", "risk flagging", "review summaries"],
		whyBuy:
			"Compliance work has clear downside risk, which makes a disciplined auditor skill commercially attractive.",
	},
	{
		slug: "analytics-reporter",
		salesPriority: 80,
		idealFor: ["operators", "fractional analysts", "agency account teams"],
		outcomes: ["ship stakeholder reports faster", "turn raw metrics into decisions", "reduce reporting churn"],
		deliverables: ["report structure", "KPI narrative framing", "dashboard summary logic"],
		whyBuy:
			"This one sells because reporting is constant, repetitive, and often too expensive for senior staff to keep doing manually.",
	},
	{
		slug: "ai-engineer",
		salesPriority: 79,
		idealFor: ["product teams", "automation consultancies", "technical founders"],
		outcomes: ["scope AI features faster", "package implementation logic", "reduce architecture guesswork"],
		deliverables: ["ML system thinking", "implementation guidance", "production-minded AI patterns"],
		whyBuy:
			"It is a strong seller for technical buyers who want a serious AI implementation skill rather than generic prompting.",
	},
	{
		slug: "developer-advocate",
		salesPriority: 78,
		idealFor: ["API startups", "platform GTM teams", "developer tool companies"],
		outcomes: ["improve launch narratives", "strengthen examples and education", "increase community resonance"],
		deliverables: ["developer messaging logic", "education structure", "community engagement framing"],
		whyBuy:
			"Developer GTM is specialized enough that buyers will pay to avoid inventing the playbook from scratch.",
	},
	{
		slug: "paid-media-auditor",
		salesPriority: 77,
		idealFor: ["paid acquisition teams", "agencies", "founders managing ad spend"],
		outcomes: ["spot wasted spend faster", "tighten campaign hygiene", "surface optimization priorities"],
		deliverables: ["audit checklist", "account triage logic", "fix prioritization"],
		whyBuy:
			"Ad buyers already spend real money on mistakes. A credible audit skill is easy to justify.",
	},
	{
		slug: "healthcare-marketing-compliance",
		salesPriority: 76,
		idealFor: ["healthcare marketers", "clinic growth teams", "regulated brand operators"],
		outcomes: ["ship safer campaigns", "reduce legal review friction", "keep messaging compliant"],
		deliverables: ["review rules", "copy constraints", "approval framing"],
		whyBuy:
			"Healthcare growth teams need compliant output, not just better copy. That makes this a high-value niche skill.",
	},
	{
		slug: "finance-mcp-bundle",
		salesPriority: 82,
		idealFor: ["finance ops teams", "bookkeepers", "operators linking systems"],
		outcomes: ["connect finance data faster", "reduce CSV shuffling", "power finance agents with live context"],
		deliverables: ["QuickBooks access", "Plaid connectivity", "reporting integrations"],
		whyBuy:
			"Finance bundles convert because buyers value faster time-to-live-data more than another standalone prompt file.",
	},
	{
		slug: "sales-mcp-bundle",
		salesPriority: 81,
		idealFor: ["revops teams", "SDR managers", "founders running outbound"],
		outcomes: ["sync CRM actions", "connect calendar and outreach", "reduce manual handoffs"],
		deliverables: ["CRM connectivity", "email and meeting stack", "sales workflow plumbing"],
		whyBuy:
			"Revenue teams buy integrations when they remove coordination debt across the stack they already pay for.",
	},
	{
		slug: "analytics-mcp-bundle",
		salesPriority: 80,
		idealFor: ["analytics teams", "dbt users", "warehouse-centric operators"],
		outcomes: ["connect warehouse-to-dashboard faster", "enable data agents safely", "reduce setup friction"],
		deliverables: ["BigQuery access", "dbt hooks", "Metabase connectivity"],
		whyBuy:
			"The buyer is clear, the stack is familiar, and the value is immediate: less wiring before insights.",
	},
	{
		slug: "healthcare-mcp-bundle",
		salesPriority: 79,
		idealFor: ["healthcare product teams", "clinic operators", "healthcare integrators"],
		outcomes: ["connect clinical systems quicker", "reduce workflow stitching", "support HIPAA-aware agent ops"],
		deliverables: ["EHR connectivity", "scheduler integration", "secure messaging stack"],
		whyBuy:
			"Healthcare integrations are expensive to figure out. A packaged bundle can justify itself on setup savings alone.",
	},
	{
		slug: "lead-to-close",
		salesPriority: 82,
		idealFor: ["sales teams", "consultancies", "founders closing deals themselves"],
		outcomes: ["reduce deal leakage", "tighten follow-up timing", "standardize close process"],
		deliverables: ["sales workflow", "stage guidance", "handoff templates"],
		whyBuy:
			"Workflow products sell when they clearly remove missed steps in revenue-critical processes. This one does.",
	},
	{
		slug: "hire-to-onboard",
		salesPriority: 81,
		idealFor: ["people teams", "recruiters", "growing startups"],
		outcomes: ["reduce hiring handoff friction", "speed up onboarding readiness", "keep hiring motion consistent"],
		deliverables: ["hiring workflow", "onboarding stages", "handoff templates"],
		whyBuy:
			"Teams understand the full journey from approved role to ready employee, so this workflow is easy to buy.",
	},
	{
		slug: "invoice-to-reconcile",
		salesPriority: 80,
		idealFor: ["finance teams", "agencies", "service businesses with recurring invoicing"],
		outcomes: ["tighten collections and reconciliation", "reduce month-end scramble", "standardize invoice handling"],
		deliverables: ["finance workflow", "reconciliation stages", "invoice templates"],
		whyBuy:
			"It is commercially strong because invoice handling is universal, repetitive, and easy to value.",
	},
	{
		slug: "content-calendar-to-publish",
		salesPriority: 78,
		idealFor: ["content teams", "marketing agencies", "founder-led brands"],
		outcomes: ["turn plans into output faster", "reduce calendar drift", "systematize publishing cadence"],
		deliverables: ["content workflow", "calendar stages", "publishing templates"],
		whyBuy:
			"Marketing teams buy when a workflow clearly moves them from ideas to shipped content with fewer missed deadlines.",
	},
];

export const productSalesProfilesBySlug = Object.fromEntries(
	productSalesProfiles.map((profile) => [profile.slug, profile]),
) satisfies Record<string, ProductSalesProfile>;
