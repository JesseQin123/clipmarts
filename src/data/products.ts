import type { Product } from "@/types/product";

export const products: Product[] = [
	// ──────────────────────────────────────────────
	// Company Templates ($29–$99)
	// ──────────────────────────────────────────────
	{
		slug: "content-marketing-agency",
		name: "Content Marketing Agency",
		tagline:
			"Eight agents that run a full content pipeline from brief to publish",
		description:
			"A complete content marketing agency running inside Paperclip. Includes a strategist agent that builds editorial calendars, an SEO researcher that pulls keyword gaps, writers that produce long-form and social copy, an editor agent for tone and fact-checking, and a distribution agent that schedules across channels. Wired together with approval workflows so nothing ships without review.",
		category: "company-templates",
		price: 49,
		stripePriceId: "price_clipmarts_content-marketing-agency",
		industry: "marketing",
		difficulty: "intermediate",
		setupTime: "10 min",
		agentCount: 8,
		compatibility: ["paperclip", "claude-code"],
		tags: ["content", "marketing", "seo", "writing", "social-media", "agency"],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/content-strategist.md",
			"agents/seo-researcher.md",
			"agents/long-form-writer.md",
			"agents/social-copy-writer.md",
			"agents/editor.md",
			"agents/image-prompter.md",
			"agents/distribution-manager.md",
			"agents/analytics-reporter.md",
			"workflows/brief-to-publish.yaml",
			"workflows/weekly-calendar.yaml",
			"skills/keyword-research.md",
			"skills/tone-matching.md",
			"README.md",
		],
		previewCode: `# company.yaml
name: content-marketing-agency
version: "1.0"
description: Full-service content pipeline

agents:
  - id: content-strategist
    role: "Plan editorial calendar and assign briefs"
    skills: [keyword-research, competitor-analysis]
    triggers:
      - cron: "0 9 * * MON"
        action: generate-weekly-calendar

  - id: seo-researcher
    role: "Identify keyword gaps and SERP opportunities"
    skills: [keyword-research]
    upstream: [content-strategist]`,
	},
	{
		slug: "dev-shop",
		name: "AI Development Shop",
		tagline: "Nine agents that triage issues, write code, review PRs, and ship",
		description:
			"A software development agency that runs on autopilot. The intake agent triages GitHub issues and estimates effort, the architect agent designs solutions, a pair of coder agents implement features with TDD, a reviewer agent catches bugs before merge, and a devops agent handles CI and deployment. All connected through Linear for project tracking.",
		category: "company-templates",
		price: 79,
		stripePriceId: "price_clipmarts_dev-shop",
		industry: "engineering",
		difficulty: "advanced",
		setupTime: "15 min",
		agentCount: 9,
		compatibility: ["paperclip", "claude-code"],
		tags: ["development", "github", "linear", "ci-cd", "code-review", "devops"],
		featured: true,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/intake-triager.md",
			"agents/solution-architect.md",
			"agents/frontend-coder.md",
			"agents/backend-coder.md",
			"agents/tdd-runner.md",
			"agents/code-reviewer.md",
			"agents/devops-deployer.md",
			"agents/docs-writer.md",
			"agents/project-manager.md",
			"workflows/issue-to-deploy.yaml",
			"workflows/hotfix.yaml",
			"skills/tdd-workflow.md",
			"skills/pr-review-checklist.md",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: ai-dev-shop
version: "1.0"
description: Autonomous software development agency

agents:
  - id: intake-triager
    role: "Triage GitHub issues, estimate story points"
    skills: [issue-analysis, effort-estimation]
    mcp_servers: [github, linear]
    triggers:
      - webhook: github.issues.opened
        action: triage-and-assign

  - id: solution-architect
    role: "Design technical solutions from triaged issues"
    skills: [system-design, dependency-mapping]
    upstream: [intake-triager]`,
	},
	{
		slug: "ecommerce-ops",
		name: "E-commerce Operations HQ",
		tagline:
			"Ten agents managing inventory, support, and fulfillment around the clock",
		description:
			"An operations center for e-commerce businesses. A customer support agent handles tickets and refunds, an inventory agent monitors stock levels and triggers reorders, a pricing agent adjusts margins based on competitor data, a fulfillment agent tracks shipments, and an analytics agent produces daily P&L summaries. Designed for Shopify and WooCommerce stores.",
		category: "company-templates",
		price: 99,
		stripePriceId: "price_clipmarts_ecommerce-ops",
		industry: "ecommerce",
		difficulty: "advanced",
		setupTime: "20 min",
		agentCount: 10,
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"ecommerce",
			"shopify",
			"inventory",
			"customer-support",
			"fulfillment",
		],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/customer-support.md",
			"agents/refund-processor.md",
			"agents/inventory-monitor.md",
			"agents/pricing-analyst.md",
			"agents/fulfillment-tracker.md",
			"agents/returns-handler.md",
			"agents/review-responder.md",
			"agents/analytics-reporter.md",
			"agents/reorder-agent.md",
			"agents/ops-manager.md",
			"workflows/order-lifecycle.yaml",
			"workflows/daily-report.yaml",
			"workflows/low-stock-alert.yaml",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: ecommerce-ops-hq
version: "1.0"
description: Full e-commerce operations center

agents:
  - id: customer-support
    role: "Respond to tickets, issue refunds under $50"
    skills: [ticket-triage, refund-policy]
    mcp_servers: [shopify, zendesk]
    limits:
      refund_max_usd: 50
      escalate_to: ops-manager

  - id: inventory-monitor
    role: "Track stock levels, trigger reorders at threshold"
    skills: [stock-forecasting]
    triggers:
      - cron: "0 */4 * * *"
        action: check-stock-levels`,
	},
	{
		slug: "youtube-factory",
		name: "YouTube Content Factory",
		tagline:
			"Six agents that research, script, and schedule your video pipeline",
		description:
			"A YouTube production pipeline powered by AI agents. A trend researcher finds topics with high search volume and low competition, a scriptwriter produces hooks and outlines, a thumbnail copy agent writes A/B test titles, and a scheduler agent manages your upload calendar. Outputs scripts in teleprompter-ready format.",
		category: "company-templates",
		price: 59,
		stripePriceId: "price_clipmarts_youtube-factory",
		industry: "creative",
		difficulty: "intermediate",
		setupTime: "10 min",
		agentCount: 6,
		compatibility: ["paperclip", "claude-code"],
		tags: ["youtube", "video", "content", "scriptwriting", "thumbnails"],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/trend-researcher.md",
			"agents/scriptwriter.md",
			"agents/thumbnail-copywriter.md",
			"agents/seo-tagger.md",
			"agents/upload-scheduler.md",
			"agents/engagement-analyst.md",
			"workflows/idea-to-upload.yaml",
			"workflows/weekly-research.yaml",
			"skills/hook-writing.md",
			"skills/youtube-seo.md",
			"templates/script-template.md",
			"README.md",
		],
		previewCode: `# company.yaml
name: youtube-content-factory
version: "1.0"
description: Automated YouTube production pipeline

agents:
  - id: trend-researcher
    role: "Find high-volume, low-competition video topics"
    skills: [youtube-seo, trend-analysis]
    triggers:
      - cron: "0 8 * * MON"
        action: weekly-topic-research
    output:
      format: markdown
      destination: topics/

  - id: scriptwriter
    role: "Write scripts from approved topic briefs"
    skills: [hook-writing, storytelling]
    upstream: [trend-researcher]`,
	},
	{
		slug: "crypto-trading-desk",
		name: "Crypto Trading Desk",
		tagline:
			"Twelve agents monitoring markets, running signals, and managing risk",
		description:
			"A multi-agent trading desk for cryptocurrency markets. Includes price feed monitors for CEX and DEX, a technical analysis agent that runs indicator scans, a sentiment agent parsing Twitter and Discord, a risk manager that enforces position limits, and an execution agent that places orders through exchange APIs. All trades logged with full audit trail.",
		category: "company-templates",
		price: 89,
		stripePriceId: "price_clipmarts_crypto-trading-desk",
		industry: "finance",
		difficulty: "advanced",
		setupTime: "25 min",
		agentCount: 12,
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"crypto",
			"trading",
			"defi",
			"risk-management",
			"market-analysis",
			"automation",
		],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/price-monitor-cex.md",
			"agents/price-monitor-dex.md",
			"agents/technical-analyst.md",
			"agents/sentiment-scanner.md",
			"agents/signal-generator.md",
			"agents/risk-manager.md",
			"agents/order-executor.md",
			"agents/portfolio-tracker.md",
			"agents/pnl-reporter.md",
			"agents/alert-dispatcher.md",
			"agents/audit-logger.md",
			"agents/desk-manager.md",
			"workflows/signal-to-execution.yaml",
			"workflows/daily-risk-report.yaml",
			"workflows/rebalance.yaml",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: crypto-trading-desk
version: "1.0"
description: Multi-agent crypto trading operation

agents:
  - id: technical-analyst
    role: "Run indicator scans on 15m, 1h, 4h candles"
    skills: [ta-indicators, pattern-recognition]
    mcp_servers: [binance, coingecko]
    triggers:
      - cron: "*/15 * * * *"
        action: scan-watchlist

  - id: risk-manager
    role: "Enforce position limits and stop-loss rules"
    skills: [risk-scoring, position-sizing]
    limits:
      max_position_pct: 5
      daily_loss_limit_pct: 2`,
	},
	{
		slug: "real-estate-leads",
		name: "Real Estate Lead Engine",
		tagline: "Seven agents that find leads, qualify them, and book showings",
		description:
			"A lead generation and nurture system for real estate agents. Scrapes new listings from MLS feeds, matches them against buyer criteria, writes personalized outreach emails, follows up on cold leads, and books showings directly into your calendar. Includes a CRM sync agent for Salesforce or HubSpot.",
		category: "company-templates",
		price: 39,
		stripePriceId: "price_clipmarts_real-estate-leads",
		industry: "real-estate",
		difficulty: "intermediate",
		setupTime: "10 min",
		agentCount: 7,
		compatibility: ["paperclip", "claude-code"],
		tags: ["real-estate", "leads", "crm", "email", "sales", "automation"],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/listing-scraper.md",
			"agents/lead-qualifier.md",
			"agents/outreach-writer.md",
			"agents/follow-up-agent.md",
			"agents/showing-scheduler.md",
			"agents/crm-syncer.md",
			"agents/market-reporter.md",
			"workflows/listing-to-showing.yaml",
			"workflows/cold-lead-nurture.yaml",
			"skills/email-personalization.md",
			"templates/outreach-email.md",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: real-estate-lead-engine
version: "1.0"
description: Automated lead gen and nurture for realtors

agents:
  - id: listing-scraper
    role: "Pull new listings from MLS and Zillow feeds"
    skills: [data-extraction, listing-parsing]
    triggers:
      - cron: "0 7,12,18 * * *"
        action: scrape-new-listings

  - id: lead-qualifier
    role: "Score leads by budget, location, and timeline"
    skills: [lead-scoring, buyer-profiling]
    upstream: [listing-scraper]
    output:
      format: json
      destination: qualified-leads/`,
	},
	{
		slug: "sales-pipeline-hq",
		name: "Sales Pipeline HQ",
		tagline:
			"Eight agents that score leads, write outreach, and close deals on autopilot",
		description:
			"A multi-agent sales operation. Lead scoring, personalized outreach, automated follow-ups, meeting booking, deal tracking, and pipeline analytics. Integrates with HubSpot/Salesforce CRM.",
		category: "company-templates",
		price: 69,
		stripePriceId: "price_clipmarts_sales-pipeline-hq",
		industry: "sales",
		difficulty: "intermediate",
		setupTime: "15 min",
		agentCount: 8,
		compatibility: ["paperclip", "claude-code"],
		tags: ["sales", "crm", "outreach", "pipeline", "hubspot", "leads"],
		featured: true,
		isNew: true,
		contents: [
			"company.yaml",
			"agents/lead-scorer.md",
			"agents/outreach-writer.md",
			"agents/follow-up-manager.md",
			"agents/meeting-booker.md",
			"agents/deal-tracker.md",
			"agents/pipeline-reporter.md",
			"agents/crm-syncer.md",
			"agents/sales-manager.md",
			"workflows/lead-to-close.yaml",
			"workflows/weekly-pipeline-review.yaml",
			"skills/personalization.md",
			"skills/objection-handling.md",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: sales-pipeline-hq
version: "1.0"
description: Multi-agent sales operation

agents:
  - id: lead-scorer
    role: "Score inbound leads by fit and intent signals"
    skills: [lead-scoring, firmographic-analysis]
    mcp_servers: [hubspot, clearbit]
    triggers:
      - webhook: hubspot.contact.created
        action: score-and-route

  - id: outreach-writer
    role: "Write personalized cold emails and sequences"
    skills: [personalization, objection-handling]
    upstream: [lead-scorer]
    output:
      format: markdown
      destination: outreach/`,
	},
	{
		slug: "legal-ops-center",
		name: "Legal Ops Center",
		tagline: "Seven agents handling contracts, compliance, and case research",
		description:
			"AI-powered legal operations. Contract review with clause extraction, compliance checking against regulatory frameworks, case law research, deadline management, and billing automation.",
		category: "company-templates",
		price: 79,
		stripePriceId: "price_clipmarts_legal-ops-center",
		industry: "legal",
		difficulty: "advanced",
		setupTime: "20 min",
		agentCount: 7,
		compatibility: ["paperclip", "claude-code"],
		tags: ["legal", "contracts", "compliance", "case-law", "billing", "ops"],
		featured: false,
		isNew: true,
		contents: [
			"company.yaml",
			"agents/contract-reviewer.md",
			"agents/clause-extractor.md",
			"agents/compliance-checker.md",
			"agents/case-researcher.md",
			"agents/deadline-tracker.md",
			"agents/billing-tracker.md",
			"agents/legal-manager.md",
			"workflows/contract-review.yaml",
			"workflows/compliance-audit.yaml",
			"skills/clause-analysis.md",
			"skills/regulatory-lookup.md",
			"README.md",
		],
		previewCode: `# company.yaml
name: legal-ops-center
version: "1.0"
description: AI-powered legal operations center

agents:
  - id: contract-reviewer
    role: "Review contracts for risks and non-standard terms"
    skills: [clause-analysis, risk-assessment]
    triggers:
      - webhook: document.uploaded
        action: start-review

  - id: compliance-checker
    role: "Check documents against regulatory frameworks"
    skills: [regulatory-lookup, compliance-scoring]
    upstream: [contract-reviewer]
    output:
      format: json
      destination: compliance-reports/`,
	},
	{
		slug: "hr-recruiting-engine",
		name: "HR Recruiting Engine",
		tagline:
			"Eight agents that post jobs, screen resumes, and onboard new hires",
		description:
			"End-to-end recruiting automation. Post jobs, screen resumes, schedule interviews, score candidates, draft offers, and coordinate onboarding. Integrates with Greenhouse/Lever.",
		category: "company-templates",
		price: 59,
		stripePriceId: "price_clipmarts_hr-recruiting-engine",
		industry: "hr",
		difficulty: "intermediate",
		setupTime: "15 min",
		agentCount: 8,
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"hr",
			"recruiting",
			"hiring",
			"onboarding",
			"greenhouse",
			"automation",
		],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/job-poster.md",
			"agents/resume-screener.md",
			"agents/interview-scheduler.md",
			"agents/candidate-scorer.md",
			"agents/offer-drafter.md",
			"agents/onboarding-coordinator.md",
			"agents/culture-matcher.md",
			"agents/hr-manager.md",
			"workflows/hire-pipeline.yaml",
			"workflows/onboarding-checklist.yaml",
			"skills/resume-parsing.md",
			"skills/culture-fit-scoring.md",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: hr-recruiting-engine
version: "1.0"
description: End-to-end recruiting automation

agents:
  - id: resume-screener
    role: "Screen resumes against job requirements"
    skills: [resume-parsing, requirement-matching]
    mcp_servers: [greenhouse]
    triggers:
      - webhook: greenhouse.application.created
        action: screen-candidate

  - id: candidate-scorer
    role: "Score candidates on skills, experience, and culture fit"
    skills: [culture-fit-scoring, skill-assessment]
    upstream: [resume-screener]
    output:
      format: json
      destination: scored-candidates/`,
	},
	{
		slug: "healthcare-clinic-ops",
		name: "Healthcare Clinic Ops",
		tagline:
			"Nine agents running appointments, billing, and compliance for clinics",
		description:
			"HIPAA-aware clinic operations. Appointment scheduling, patient intake, chart summarization, medical billing codes, referral coordination, prescription tracking, and compliance auditing.",
		category: "company-templates",
		price: 89,
		stripePriceId: "price_clipmarts_healthcare-clinic-ops",
		industry: "healthcare",
		difficulty: "advanced",
		setupTime: "25 min",
		agentCount: 9,
		compatibility: ["paperclip", "claude-code"],
		tags: ["healthcare", "hipaa", "clinic", "billing", "compliance", "medical"],
		featured: true,
		isNew: true,
		contents: [
			"company.yaml",
			"agents/appointment-scheduler.md",
			"agents/patient-intake.md",
			"agents/chart-summarizer.md",
			"agents/billing-coder.md",
			"agents/referral-coordinator.md",
			"agents/prescription-tracker.md",
			"agents/compliance-auditor.md",
			"agents/patient-communicator.md",
			"agents/clinic-manager.md",
			"workflows/patient-visit.yaml",
			"workflows/billing-cycle.yaml",
			"workflows/compliance-audit.yaml",
			"skills/icd-coding.md",
			"skills/hipaa-compliance.md",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: healthcare-clinic-ops
version: "1.0"
description: HIPAA-aware clinic operations center

agents:
  - id: appointment-scheduler
    role: "Schedule and manage patient appointments"
    skills: [calendar-optimization, availability-matching]
    mcp_servers: [ehr-connector, calendar]
    triggers:
      - webhook: appointment.requested
        action: schedule-appointment

  - id: billing-coder
    role: "Assign ICD-10 and CPT codes from chart notes"
    skills: [icd-coding, cpt-mapping]
    upstream: [chart-summarizer]
    compliance:
      hipaa: true
      audit_logging: required`,
	},
	{
		slug: "education-course-factory",
		name: "Education Course Factory",
		tagline:
			"Six agents that design curricula, build lessons, and generate assessments",
		description:
			"Course creation pipeline. Design curricula, build lesson plans, generate assessments, format content for LMS platforms, and track student progress.",
		category: "company-templates",
		price: 49,
		stripePriceId: "price_clipmarts_education-course-factory",
		industry: "education",
		difficulty: "intermediate",
		setupTime: "10 min",
		agentCount: 6,
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"education",
			"courses",
			"curriculum",
			"lms",
			"assessment",
			"e-learning",
		],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/curriculum-designer.md",
			"agents/lesson-planner.md",
			"agents/quiz-generator.md",
			"agents/content-formatter.md",
			"agents/student-assessor.md",
			"agents/course-manager.md",
			"workflows/course-creation.yaml",
			"workflows/assessment-pipeline.yaml",
			"skills/bloom-taxonomy.md",
			"skills/quiz-design.md",
			"templates/lesson-template.md",
			"README.md",
		],
		previewCode: `# company.yaml
name: education-course-factory
version: "1.0"
description: Automated course creation pipeline

agents:
  - id: curriculum-designer
    role: "Design course structure and learning objectives"
    skills: [bloom-taxonomy, curriculum-mapping]
    triggers:
      - webhook: course.requested
        action: design-curriculum

  - id: quiz-generator
    role: "Generate assessments aligned to learning objectives"
    skills: [quiz-design, difficulty-calibration]
    upstream: [lesson-planner]
    output:
      format: markdown
      destination: assessments/`,
	},
	{
		slug: "data-analytics-bureau",
		name: "Data Analytics Bureau",
		tagline: "Eight agents collecting, analyzing, and reporting on your data",
		description:
			"Full-service data analytics. Collection, schema analysis, automated queries, visualization generation, report writing, anomaly detection, and pipeline monitoring.",
		category: "company-templates",
		price: 69,
		stripePriceId: "price_clipmarts_data-analytics-bureau",
		industry: "data-analytics",
		difficulty: "advanced",
		setupTime: "20 min",
		agentCount: 8,
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"data",
			"analytics",
			"visualization",
			"reporting",
			"anomaly-detection",
			"pipeline",
		],
		featured: false,
		isNew: true,
		contents: [
			"company.yaml",
			"agents/data-collector.md",
			"agents/schema-analyzer.md",
			"agents/query-builder.md",
			"agents/visualization-designer.md",
			"agents/report-writer.md",
			"agents/anomaly-detector.md",
			"agents/pipeline-monitor.md",
			"agents/analytics-manager.md",
			"workflows/data-pipeline.yaml",
			"workflows/weekly-report.yaml",
			"skills/sql-optimization.md",
			"skills/chart-selection.md",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: data-analytics-bureau
version: "1.0"
description: Full-service data analytics operation

agents:
  - id: schema-analyzer
    role: "Analyze data schemas and detect quality issues"
    skills: [schema-validation, type-inference]
    mcp_servers: [bigquery, postgres]
    triggers:
      - webhook: dataset.updated
        action: analyze-schema

  - id: anomaly-detector
    role: "Detect anomalies in metrics and data pipelines"
    skills: [statistical-analysis, threshold-alerting]
    triggers:
      - cron: "0 */2 * * *"
        action: scan-metrics`,
	},
	{
		slug: "customer-success-hub",
		name: "Customer Success Hub",
		tagline:
			"Seven agents scoring health, predicting churn, and driving renewals",
		description:
			"Proactive customer success. Health scoring, churn prediction, automated outreach, ticket analysis, renewal tracking, and feedback collection.",
		category: "company-templates",
		price: 59,
		stripePriceId: "price_clipmarts_customer-success-hub",
		industry: "customer-success",
		difficulty: "intermediate",
		setupTime: "15 min",
		agentCount: 7,
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"customer-success",
			"churn",
			"health-score",
			"renewals",
			"feedback",
			"saas",
		],
		featured: false,
		isNew: true,
		contents: [
			"company.yaml",
			"agents/health-scorer.md",
			"agents/churn-predictor.md",
			"agents/outreach-planner.md",
			"agents/ticket-analyzer.md",
			"agents/renewal-tracker.md",
			"agents/feedback-collector.md",
			"agents/cs-manager.md",
			"workflows/health-check.yaml",
			"workflows/renewal-pipeline.yaml",
			"skills/health-scoring.md",
			"skills/churn-signals.md",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: customer-success-hub
version: "1.0"
description: Proactive customer success operations

agents:
  - id: health-scorer
    role: "Score customer health from usage and engagement data"
    skills: [health-scoring, metric-aggregation]
    mcp_servers: [mixpanel, intercom]
    triggers:
      - cron: "0 6 * * *"
        action: daily-health-scores

  - id: churn-predictor
    role: "Predict churn risk and recommend interventions"
    skills: [churn-signals, risk-modeling]
    upstream: [health-scorer]
    output:
      format: json
      destination: churn-alerts/`,
	},
	{
		slug: "design-studio",
		name: "Design Studio",
		tagline:
			"Six agents that interpret briefs, create assets, and manage revisions",
		description:
			"Creative design automation. Interpret briefs, create moodboards, generate assets, write copy, collect feedback, and manage revisions.",
		category: "company-templates",
		price: 49,
		stripePriceId: "price_clipmarts_design-studio",
		industry: "creative",
		difficulty: "beginner",
		setupTime: "10 min",
		agentCount: 6,
		compatibility: ["paperclip", "claude-code"],
		tags: ["design", "creative", "assets", "branding", "copy", "moodboard"],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/brief-interpreter.md",
			"agents/moodboard-creator.md",
			"agents/asset-generator.md",
			"agents/copy-writer.md",
			"agents/feedback-collector.md",
			"agents/studio-manager.md",
			"workflows/brief-to-delivery.yaml",
			"workflows/revision-cycle.yaml",
			"skills/brand-analysis.md",
			"skills/visual-direction.md",
			"README.md",
		],
		previewCode: `# company.yaml
name: design-studio
version: "1.0"
description: Creative design automation studio

agents:
  - id: brief-interpreter
    role: "Parse creative briefs into actionable requirements"
    skills: [brand-analysis, requirement-extraction]
    triggers:
      - webhook: brief.submitted
        action: parse-brief

  - id: moodboard-creator
    role: "Create visual direction from brief requirements"
    skills: [visual-direction, style-matching]
    upstream: [brief-interpreter]
    output:
      format: markdown
      destination: moodboards/`,
	},
	{
		slug: "finance-back-office",
		name: "Finance Back Office",
		tagline:
			"Nine agents handling invoices, payroll, reconciliation, and tax prep",
		description:
			"Automated back office for finance teams. Invoice processing, expense categorization, bank reconciliation, tax prep, cash flow forecasting, audit logging, payroll calculations, and budget tracking.",
		category: "company-templates",
		price: 79,
		stripePriceId: "price_clipmarts_finance-back-office",
		industry: "finance",
		difficulty: "advanced",
		setupTime: "20 min",
		agentCount: 9,
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"finance",
			"invoicing",
			"payroll",
			"tax",
			"reconciliation",
			"accounting",
		],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/invoice-processor.md",
			"agents/expense-categorizer.md",
			"agents/reconciliation-agent.md",
			"agents/tax-preparer.md",
			"agents/cash-flow-forecaster.md",
			"agents/audit-trail-logger.md",
			"agents/payroll-calculator.md",
			"agents/budget-tracker.md",
			"agents/finance-manager.md",
			"workflows/month-end-close.yaml",
			"workflows/invoice-pipeline.yaml",
			"skills/gaap-compliance.md",
			"skills/tax-rules.md",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: finance-back-office
version: "1.0"
description: Automated finance back office

agents:
  - id: invoice-processor
    role: "Extract data from invoices and route for approval"
    skills: [ocr-extraction, invoice-validation]
    mcp_servers: [quickbooks, email]
    triggers:
      - webhook: email.received
        filter: has_attachment
        action: process-invoice

  - id: reconciliation-agent
    role: "Match transactions across bank and books"
    skills: [transaction-matching, variance-analysis]
    triggers:
      - cron: "0 22 * * *"
        action: daily-reconciliation`,
	},
	{
		slug: "devops-command-center",
		name: "DevOps Command Center",
		tagline:
			"Eight agents managing deploys, incidents, and infrastructure health",
		description:
			"DevOps/SRE operations center. Deployment management, incident response, log analysis, metric alerting, capacity planning, security scanning, and automated runbook execution.",
		category: "company-templates",
		price: 69,
		stripePriceId: "price_clipmarts_devops-command-center",
		industry: "engineering",
		difficulty: "advanced",
		setupTime: "20 min",
		agentCount: 8,
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"devops",
			"sre",
			"incidents",
			"deployment",
			"monitoring",
			"security",
		],
		featured: false,
		isNew: false,
		contents: [
			"company.yaml",
			"agents/deploy-manager.md",
			"agents/incident-responder.md",
			"agents/log-analyzer.md",
			"agents/metric-alerter.md",
			"agents/capacity-planner.md",
			"agents/security-scanner.md",
			"agents/runbook-executor.md",
			"agents/sre-manager.md",
			"workflows/deploy-pipeline.yaml",
			"workflows/incident-response.yaml",
			"skills/log-parsing.md",
			"skills/runbook-execution.md",
			"mcp-servers.json",
			"README.md",
		],
		previewCode: `# company.yaml
name: devops-command-center
version: "1.0"
description: DevOps/SRE operations center

agents:
  - id: deploy-manager
    role: "Manage deployment pipelines and rollbacks"
    skills: [deploy-orchestration, rollback-strategy]
    mcp_servers: [github, datadog, pagerduty]
    triggers:
      - webhook: github.deployment.created
        action: manage-deploy

  - id: incident-responder
    role: "Classify incidents, page on-call, run playbooks"
    skills: [severity-classification, communication]
    triggers:
      - webhook: pagerduty.incident.triggered
        action: respond-to-incident`,
	},

	// ──────────────────────────────────────────────
	// Agent Skills (Free–$19)
	// ──────────────────────────────────────────────
	{
		slug: "tdd-master",
		name: "TDD Master Skill",
		tagline: "Write the test first, every time, without being told",
		description:
			"A skill file that rewires your agent to follow strict test-driven development. It writes a failing test before touching implementation code, runs the test to confirm failure, writes the minimal code to pass, then refactors. Includes red-green-refactor enforcement, coverage thresholds, and instructions for Jest, Vitest, and pytest.",
		category: "agent-skills",
		price: 9,
		stripePriceId: "price_clipmarts_tdd-master",
		industry: "engineering",
		difficulty: "intermediate",
		setupTime: "2 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["tdd", "testing", "jest", "vitest", "pytest", "quality"],
		featured: false,
		isNew: false,
		contents: [
			"tdd-master.md",
			"examples/jest-example.md",
			"examples/vitest-example.md",
			"examples/pytest-example.md",
			"config/coverage-thresholds.yaml",
			"README.md",
		],
		previewCode: `# TDD Master Skill

## Core Loop
For every code change, follow this exact sequence:

1. **RED** — Write a failing test that describes the behavior
   - Test must fail for the RIGHT reason
   - Run: \`npm test -- --testPathPattern=<file>\`
   - Confirm: test output shows expected failure

2. **GREEN** — Write the minimum code to pass
   - No extra logic, no future-proofing
   - Run the test again, confirm it passes

3. **REFACTOR** — Clean up without changing behavior
   - All tests must still pass after refactor
   - Extract helpers only on third duplication`,
	},
	{
		slug: "debug-detective",
		name: "Debug Detective",
		tagline: "Systematic bug isolation instead of random print statements",
		description:
			"A debugging skill that forces structured problem-solving. Instead of scattering console.log statements, the agent forms a hypothesis, identifies the minimal reproduction path, uses binary search through the call stack, checks recent git changes in the affected area, and produces a root-cause analysis before writing any fix.",
		category: "agent-skills",
		price: 0,
		stripePriceId: "price_clipmarts_debug-detective",
		industry: "engineering",
		difficulty: "beginner",
		setupTime: "1 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["debugging", "troubleshooting", "diagnostics", "free"],
		featured: false,
		isNew: false,
		contents: [
			"debug-detective.md",
			"examples/null-pointer-walkthrough.md",
			"examples/race-condition-walkthrough.md",
			"templates/bug-report.md",
			"templates/root-cause-analysis.md",
			"README.md",
		],
		previewCode: `# Debug Detective Skill

## Investigation Protocol
When a bug is reported, follow these steps IN ORDER:

### 1. Reproduce
- Get the exact error message and stack trace
- Find the minimal input that triggers the bug
- Confirm: "I can reproduce this with: [steps]"

### 2. Hypothesize
- List 3 possible causes, ranked by likelihood
- For each: what evidence would confirm or rule it out?

### 3. Isolate (Binary Search)
- Check git blame on the failing line
- Find the last commit where this worked
- Narrow: is the bug in input, logic, or output?`,
	},
	{
		slug: "code-review-pro",
		name: "Code Review Pro",
		tagline: "Catch real bugs, skip the nitpicks",
		description:
			"A code review skill focused on what actually matters. The agent checks for logic errors, security issues, missing error handling, and performance regressions. It skips style nitpicks (that is what linters are for) and produces actionable feedback with severity levels. Includes checklists for React, Node.js, and Python codebases.",
		category: "agent-skills",
		price: 9,
		stripePriceId: "price_clipmarts_code-review-pro",
		industry: "engineering",
		difficulty: "intermediate",
		setupTime: "2 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["code-review", "security", "quality", "pull-requests"],
		featured: false,
		isNew: false,
		contents: [
			"code-review-pro.md",
			"checklists/react-checklist.md",
			"checklists/node-checklist.md",
			"checklists/python-checklist.md",
			"checklists/security-checklist.md",
			"examples/good-review.md",
			"examples/bad-review.md",
			"README.md",
		],
		previewCode: `# Code Review Pro Skill

## Review Priority (check in this order)

### P0 — Blocking
- [ ] Security: SQL injection, XSS, auth bypass
- [ ] Data loss: missing transactions, silent failures
- [ ] Logic errors: off-by-one, null derefs, race conditions

### P1 — Important
- [ ] Error handling: uncaught exceptions, missing fallbacks
- [ ] Performance: N+1 queries, unbounded loops, memory leaks
- [ ] Edge cases: empty inputs, max values, unicode

### P2 — Suggestions (non-blocking)
- [ ] Naming: unclear variable or function names
- [ ] Structure: large functions that should be split
- [ ] Tests: missing coverage for new branches`,
	},
	{
		slug: "research-analyst",
		name: "Research Analyst",
		tagline: "Deep research with sources, not hallucinated summaries",
		description:
			"A research skill that produces sourced, structured reports. The agent searches the web, reads full documents, extracts claims with citations, cross-references multiple sources, flags contradictions, and outputs a final brief with confidence levels. Designed for market research, competitive analysis, and due diligence.",
		category: "agent-skills",
		price: 14,
		stripePriceId: "price_clipmarts_research-analyst",
		difficulty: "beginner",
		setupTime: "2 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["research", "analysis", "web-search", "reports", "due-diligence"],
		featured: true,
		isNew: false,
		contents: [
			"research-analyst.md",
			"templates/market-research-brief.md",
			"templates/competitive-analysis.md",
			"templates/due-diligence-report.md",
			"examples/sample-brief.md",
			"config/source-ranking.yaml",
			"README.md",
		],
		previewCode: `# Research Analyst Skill

## Research Protocol

### Phase 1: Scoping
- Restate the research question in your own words
- Identify 3-5 sub-questions that must be answered
- List known constraints: time period, geography, industry

### Phase 2: Collection
- Search at least 5 independent sources
- For each source, extract:
  - Key claims (with direct quotes)
  - Publication date and author credibility
  - Potential bias or conflict of interest

### Phase 3: Synthesis
- Cross-reference claims across sources
- Flag contradictions with: [SOURCE A] vs [SOURCE B]
- Assign confidence: HIGH / MEDIUM / LOW per claim`,
	},
	{
		slug: "content-writer",
		name: "Content Writer",
		tagline: "Long-form articles that read like a human wrote them",
		description:
			"A writing skill that produces well-structured long-form content. The agent outlines before drafting, writes in a clear conversational tone, avoids filler phrases and corporate jargon, includes specific examples, and self-edits for readability. Supports blog posts, newsletters, documentation, and landing page copy.",
		category: "agent-skills",
		price: 9,
		stripePriceId: "price_clipmarts_content-writer",
		industry: "marketing",
		difficulty: "beginner",
		setupTime: "1 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["writing", "content", "blog", "newsletter", "copywriting"],
		featured: false,
		isNew: false,
		contents: [
			"content-writer.md",
			"templates/blog-post.md",
			"templates/newsletter.md",
			"templates/landing-page.md",
			"examples/before-after.md",
			"config/tone-guide.yaml",
			"README.md",
		],
		previewCode: `# Content Writer Skill

## Writing Rules

### Structure
- Start with a hook: question, stat, or bold claim
- One idea per paragraph, 3 sentences max
- Use subheadings every 200-300 words
- End with a clear takeaway or call to action

### Voice
- Write like you are explaining to a smart friend
- NO: "In today's fast-paced world..."
- NO: "It's important to note that..."
- NO: "When it comes to..."
- YES: Specific examples, concrete numbers, short sentences

### Self-Edit Pass
- Remove every adverb. Add back only if meaning changes.
- Replace passive voice with active voice.
- Cut any sentence that restates the previous one.`,
	},
	{
		slug: "data-pipeline-analyst",
		name: "Data Pipeline Analyst",
		tagline: "Turn messy CSVs into clean, queryable datasets with validation",
		description:
			"A data engineering skill for agents that work with structured data. The agent inspects schemas, detects anomalies, writes transformation logic, validates output against expectations, and produces data quality reports. Supports CSV, JSON, SQL databases, and Parquet files. Includes common transforms for deduplication, normalization, and enrichment.",
		category: "agent-skills",
		price: 19,
		stripePriceId: "price_clipmarts_data-pipeline-analyst",
		industry: "data-analytics",
		difficulty: "advanced",
		setupTime: "3 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["data", "etl", "csv", "sql", "pipeline", "analytics"],
		featured: false,
		isNew: false,
		contents: [
			"data-pipeline-analyst.md",
			"transforms/deduplication.md",
			"transforms/normalization.md",
			"transforms/enrichment.md",
			"templates/data-quality-report.md",
			"templates/schema-analysis.md",
			"examples/csv-cleanup.md",
			"examples/sql-migration.md",
			"config/validation-rules.yaml",
			"README.md",
		],
		previewCode: `# Data Pipeline Analyst Skill

## Pipeline Protocol

### 1. Schema Inspection
- Read first 100 rows and infer column types
- Report: row count, null rate per column, unique counts
- Flag: mixed types, encoding issues, date format inconsistencies

### 2. Quality Check
- Duplicates: check by primary key or full-row hash
- Outliers: flag values > 3 std devs from mean (numeric cols)
- Missing: report null percentage, suggest imputation strategy

### 3. Transform Plan
Before writing any transform code:
- State input schema -> output schema
- List every column that changes and why
- Estimate output row count
- Write validation query to confirm correctness`,
	},
	{
		slug: "cold-outreach-writer",
		name: "Cold Outreach Writer",
		tagline:
			"Personalized cold emails and LinkedIn messages with high reply rates",
		description:
			"Skill for writing personalized cold emails and LinkedIn messages with high reply rates. Includes research protocol, personalization hooks, A/B testing templates, and follow-up sequences.",
		category: "agent-skills",
		price: 14,
		stripePriceId: "price_clipmarts_cold-outreach-writer",
		industry: "sales",
		difficulty: "intermediate",
		setupTime: "2 min",
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"sales",
			"outreach",
			"email",
			"linkedin",
			"cold-email",
			"personalization",
		],
		featured: false,
		isNew: true,
		contents: [
			"cold-outreach-writer.md",
			"templates/cold-email.md",
			"templates/linkedin-message.md",
			"templates/follow-up-sequence.md",
			"examples/ab-test-results.md",
			"config/personalization-hooks.yaml",
			"README.md",
		],
		previewCode: `# Cold Outreach Writer Skill

## Research Protocol (before writing)
1. Find 3 personalization hooks:
   - Recent company news, funding, or product launch
   - Shared connections or mutual interests
   - Specific pain point from their job posting or blog

## Email Structure
- Subject: Under 6 words, no clickbait
- Opening: Reference something specific about THEM (not you)
- Value prop: One sentence, their language not yours
- CTA: Low-friction ask (15-min call, not "buy now")
- Length: Under 100 words total

## A/B Testing
- Test one variable at a time: subject, opener, or CTA
- Minimum 50 sends per variant before drawing conclusions
- Track: open rate, reply rate, meeting booked rate`,
	},
	{
		slug: "contract-reviewer",
		name: "Contract Reviewer",
		tagline: "Clause-level contract analysis with structured risk assessment",
		description:
			"Skill for reviewing contracts with clause-level analysis. Identifies risks, missing provisions, non-standard terms, and compliance issues. Outputs structured risk assessment.",
		category: "agent-skills",
		price: 19,
		stripePriceId: "price_clipmarts_contract-reviewer",
		industry: "legal",
		difficulty: "advanced",
		setupTime: "3 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["legal", "contracts", "risk", "compliance", "clauses", "review"],
		featured: false,
		isNew: false,
		contents: [
			"contract-reviewer.md",
			"checklists/standard-clauses.md",
			"checklists/risk-factors.md",
			"templates/risk-assessment.md",
			"examples/nda-review.md",
			"examples/saas-agreement-review.md",
			"README.md",
		],
		previewCode: `# Contract Reviewer Skill

## Review Protocol

### 1. Document Classification
- Identify contract type: NDA, SaaS, employment, vendor, etc.
- Note governing law and jurisdiction
- Flag expiration date and renewal terms

### 2. Clause-Level Analysis
For each clause, assess:
- **Standard vs Non-Standard**: flag deviations from market terms
- **Risk Level**: LOW / MEDIUM / HIGH / CRITICAL
- **Missing Provisions**: indemnification, limitation of liability, IP

### 3. Risk Assessment Output
| Clause | Risk | Issue | Recommendation |
|--------|------|-------|----------------|
| Indemnification | HIGH | Unlimited liability | Cap at contract value |
| Termination | MEDIUM | 90-day notice | Negotiate to 30-day |`,
	},
	{
		slug: "sql-query-builder",
		name: "SQL Query Builder",
		tagline: "Natural language to optimized SQL with safety checks",
		description:
			"Skill for translating natural language questions into optimized SQL queries. Supports PostgreSQL, MySQL, and SQLite. Includes query optimization tips and safety checks.",
		category: "agent-skills",
		price: 9,
		stripePriceId: "price_clipmarts_sql-query-builder",
		industry: "data-analytics",
		difficulty: "beginner",
		setupTime: "1 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["sql", "database", "queries", "postgresql", "mysql", "data"],
		featured: false,
		isNew: false,
		contents: [
			"sql-query-builder.md",
			"examples/postgresql-queries.md",
			"examples/mysql-queries.md",
			"examples/sqlite-queries.md",
			"config/safety-checks.yaml",
			"README.md",
		],
		previewCode: `# SQL Query Builder Skill

## Translation Protocol
1. Restate the question in plain English
2. Identify: tables, columns, joins, filters, aggregations
3. Write the query with comments explaining each section

## Safety Checks (always apply)
- [ ] No DELETE or DROP without explicit confirmation
- [ ] WHERE clause present on UPDATE statements
- [ ] LIMIT clause on exploratory SELECT queries
- [ ] JOIN conditions specified (no accidental cross joins)

## Optimization Tips
- Use EXISTS instead of IN for subqueries
- Index columns used in WHERE and JOIN conditions
- Avoid SELECT * in production queries
- Use EXPLAIN ANALYZE to verify query plans`,
	},
	{
		slug: "patient-note-summarizer",
		name: "Patient Note Summarizer",
		tagline:
			"Clinical notes to structured summaries with HIPAA-aware processing",
		description:
			"Skill for summarizing clinical notes into structured formats. Extracts diagnoses, medications, vitals, and action items. HIPAA-aware processing guidelines.",
		category: "agent-skills",
		price: 14,
		stripePriceId: "price_clipmarts_patient-note-summarizer",
		industry: "healthcare",
		difficulty: "intermediate",
		setupTime: "2 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["healthcare", "clinical", "hipaa", "notes", "medical", "ehr"],
		featured: false,
		isNew: false,
		contents: [
			"patient-note-summarizer.md",
			"templates/soap-note.md",
			"templates/discharge-summary.md",
			"checklists/hipaa-compliance.md",
			"examples/progress-note.md",
			"config/phi-handling.yaml",
			"README.md",
		],
		previewCode: `# Patient Note Summarizer Skill

## HIPAA Compliance
- NEVER store or log PHI outside approved systems
- De-identify all examples and test data
- Flag any PHI detected in non-secure contexts

## Extraction Protocol
From each clinical note, extract:
1. **Chief Complaint**: Primary reason for visit
2. **Diagnoses**: ICD-10 codes if available
3. **Medications**: Name, dose, frequency, changes
4. **Vitals**: BP, HR, temp, SpO2, weight
5. **Action Items**: Follow-ups, referrals, orders

## Output Format (SOAP)
- **S**ubjective: Patient-reported symptoms
- **O**bjective: Exam findings and vitals
- **A**ssessment: Diagnoses and clinical reasoning
- **P**lan: Treatment plan and next steps`,
	},
	{
		slug: "lesson-plan-builder",
		name: "Lesson Plan Builder",
		tagline:
			"Structured lesson plans with objectives, activities, and assessments",
		description:
			"Skill for creating structured lesson plans with learning objectives, activities, assessments, and differentiation strategies. Supports multiple grade levels and subjects.",
		category: "agent-skills",
		price: 9,
		stripePriceId: "price_clipmarts_lesson-plan-builder",
		industry: "education",
		difficulty: "beginner",
		setupTime: "1 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["education", "lesson-plans", "teaching", "curriculum", "assessment"],
		featured: false,
		isNew: false,
		contents: [
			"lesson-plan-builder.md",
			"templates/lesson-plan.md",
			"templates/assessment-rubric.md",
			"examples/elementary-lesson.md",
			"examples/high-school-lesson.md",
			"config/bloom-verbs.yaml",
			"README.md",
		],
		previewCode: `# Lesson Plan Builder Skill

## Lesson Plan Structure
1. **Learning Objectives** (use Bloom's taxonomy verbs)
   - Students will be able to [verb] [concept]
   - Maximum 3 objectives per lesson

2. **Warm-Up** (5-10 min)
   - Connect to prior knowledge
   - Engage with a question or scenario

3. **Direct Instruction** (15-20 min)
   - Key concepts with examples
   - Check for understanding every 5 minutes

4. **Guided Practice** (15-20 min)
   - Structured activity with scaffolding
   - Differentiation: below / on / above grade level

5. **Assessment**
   - Exit ticket aligned to learning objectives
   - Success criteria: 80% accuracy minimum`,
	},
	{
		slug: "financial-modeler",
		name: "Financial Modeler",
		tagline: "Revenue projections, sensitivity analysis, and scenario planning",
		description:
			"Skill for building financial models with revenue projections, cost structures, sensitivity analysis, and scenario planning. Outputs spreadsheet-ready formulas.",
		category: "agent-skills",
		price: 19,
		stripePriceId: "price_clipmarts_financial-modeler",
		industry: "finance",
		difficulty: "advanced",
		setupTime: "3 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["finance", "modeling", "projections", "sensitivity", "spreadsheets"],
		featured: false,
		isNew: false,
		contents: [
			"financial-modeler.md",
			"templates/three-statement-model.md",
			"templates/dcf-model.md",
			"templates/sensitivity-table.md",
			"examples/saas-model.md",
			"examples/ecommerce-model.md",
			"config/formula-library.yaml",
			"README.md",
		],
		previewCode: `# Financial Modeler Skill

## Model Structure
1. **Assumptions Tab** — all inputs in one place
   - Revenue drivers: price, units, growth rate
   - Cost drivers: COGS%, OpEx by category
   - Financing: debt terms, equity raises

2. **Revenue Model**
   - Bottom-up: # customers x ARPU x retention
   - Top-down: TAM x market share x pricing
   - Reconcile both approaches

3. **Sensitivity Analysis**
   - 2-variable data table: growth rate vs churn rate
   - Scenarios: base, bull (+20%), bear (-20%)
   - Output: revenue, EBITDA, cash runway for each

## Output Format
- Formulas in Excel/Sheets syntax
- Color coding: blue = input, black = formula
- Monthly granularity for Year 1, quarterly for Years 2-3`,
	},
	{
		slug: "incident-responder",
		name: "Incident Responder",
		tagline: "Structured incident response from detection to post-mortem",
		description:
			"Skill for structured incident response. Severity classification, impact assessment, communication templates, root cause analysis, and post-mortem facilitation.",
		category: "agent-skills",
		price: 14,
		stripePriceId: "price_clipmarts_incident-responder",
		industry: "engineering",
		difficulty: "intermediate",
		setupTime: "2 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["incidents", "sre", "on-call", "post-mortem", "devops", "response"],
		featured: false,
		isNew: false,
		contents: [
			"incident-responder.md",
			"templates/incident-report.md",
			"templates/post-mortem.md",
			"templates/status-update.md",
			"checklists/severity-matrix.md",
			"examples/p1-incident.md",
			"README.md",
		],
		previewCode: `# Incident Responder Skill

## Severity Classification
- **SEV1**: Service down, all users affected, revenue impact
- **SEV2**: Degraded performance, >10% users affected
- **SEV3**: Minor issue, workaround available
- **SEV4**: Cosmetic or non-urgent issue

## Response Protocol
1. **Acknowledge** (within 5 min for SEV1/2)
   - Assign incident commander
   - Open dedicated channel: #inc-YYYY-MM-DD-title

2. **Assess** (within 15 min)
   - What is broken? Who is affected? Since when?
   - Is there a quick mitigation (rollback, feature flag)?

3. **Communicate** (every 30 min for SEV1)
   - Internal: engineering channel + stakeholders
   - External: status page update (if customer-facing)

4. **Post-Mortem** (within 48 hours)
   - Timeline, root cause, contributing factors
   - Action items with owners and due dates`,
	},
	{
		slug: "customer-health-scorer",
		name: "Customer Health Scorer",
		tagline:
			"Score customer health from usage, tickets, and engagement signals",
		description:
			"Skill for scoring customer health using product usage, support tickets, NPS responses, and engagement metrics. Outputs risk tier and recommended actions.",
		category: "agent-skills",
		price: 14,
		stripePriceId: "price_clipmarts_customer-health-scorer",
		industry: "customer-success",
		difficulty: "intermediate",
		setupTime: "2 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["customer-success", "health-score", "churn", "engagement", "saas"],
		featured: false,
		isNew: false,
		contents: [
			"customer-health-scorer.md",
			"templates/health-scorecard.md",
			"templates/intervention-playbook.md",
			"examples/healthy-customer.md",
			"examples/at-risk-customer.md",
			"config/scoring-weights.yaml",
			"README.md",
		],
		previewCode: `# Customer Health Scorer Skill

## Health Score Components (weighted)
| Signal | Weight | Data Source |
|--------|--------|-------------|
| Product usage (DAU/MAU) | 30% | Analytics |
| Support ticket volume | 20% | Helpdesk |
| NPS / CSAT score | 15% | Surveys |
| Feature adoption | 15% | Analytics |
| Contract value trend | 10% | CRM |
| Executive engagement | 10% | CRM |

## Risk Tiers
- **Healthy** (80-100): Expand opportunities
- **Stable** (60-79): Monitor, nurture relationship
- **At Risk** (40-59): Proactive outreach, QBR
- **Critical** (0-39): Executive escalation, save plan

## Recommended Actions per Tier
- Critical: Schedule exec sponsor call within 48h
- At Risk: Send personalized value report, offer training
- Stable: Share product updates, request referral
- Healthy: Propose upsell, invite to beta programs`,
	},
	{
		slug: "seo-auditor",
		name: "SEO Auditor",
		tagline: "Audit websites for SEO issues with a prioritized fix list",
		description:
			"Skill for auditing websites for SEO issues. Checks meta tags, page speed indicators, content quality, internal linking, and schema markup. Outputs prioritized fix list.",
		category: "agent-skills",
		price: 9,
		stripePriceId: "price_clipmarts_seo-auditor",
		industry: "marketing",
		difficulty: "beginner",
		setupTime: "1 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["seo", "audit", "marketing", "meta-tags", "performance", "content"],
		featured: false,
		isNew: false,
		contents: [
			"seo-auditor.md",
			"checklists/on-page-seo.md",
			"checklists/technical-seo.md",
			"checklists/content-quality.md",
			"templates/audit-report.md",
			"examples/sample-audit.md",
			"README.md",
		],
		previewCode: `# SEO Auditor Skill

## Audit Checklist

### Technical SEO
- [ ] Title tag: present, under 60 chars, includes target keyword
- [ ] Meta description: present, under 155 chars, compelling
- [ ] H1: exactly one per page, matches search intent
- [ ] Canonical URL: set correctly, no self-referencing loops
- [ ] robots.txt: not blocking important pages

### Content Quality
- [ ] Word count: minimum 300 for index-worthy pages
- [ ] Keyword density: 1-2%, no stuffing
- [ ] Internal links: at least 3 per page to related content
- [ ] Image alt text: descriptive, includes keyword where natural

### Page Speed Indicators
- [ ] Images: compressed, using modern formats (WebP/AVIF)
- [ ] JavaScript: deferred or async loading
- [ ] CSS: critical CSS inlined, rest deferred`,
	},
	{
		slug: "api-integration-builder",
		name: "API Integration Builder",
		tagline: "Build API integrations with auth, error handling, and webhooks",
		description:
			"Free skill for building API integrations. Covers REST and GraphQL, authentication patterns, error handling, rate limiting, and webhook setup. Includes code templates.",
		category: "agent-skills",
		price: 0,
		stripePriceId: "price_clipmarts_api-integration-builder",
		industry: "engineering",
		difficulty: "intermediate",
		setupTime: "2 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["api", "integration", "rest", "graphql", "webhooks", "free"],
		featured: false,
		isNew: false,
		contents: [
			"api-integration-builder.md",
			"templates/rest-client.md",
			"templates/graphql-client.md",
			"templates/webhook-handler.md",
			"checklists/auth-patterns.md",
			"checklists/error-handling.md",
			"examples/stripe-integration.md",
			"examples/github-integration.md",
			"README.md",
		],
		previewCode: `# API Integration Builder Skill

## Integration Checklist
1. **Authentication**: OAuth2, API key, or JWT?
2. **Rate Limiting**: respect headers, implement backoff
3. **Error Handling**: retry transient, surface permanent
4. **Webhook Verification**: validate signatures

## REST Client Template
\`\`\`typescript
const client = {
  baseURL: "https://api.example.com/v1",
  headers: { Authorization: \`Bearer \${API_KEY}\` },
  retry: { attempts: 3, backoff: "exponential" },
  timeout: 30_000,
};
\`\`\`

## Error Handling Strategy
- 400: Log request body, surface validation errors
- 401/403: Refresh token, retry once
- 429: Read Retry-After header, wait and retry
- 500+: Retry with exponential backoff (max 3)`,
	},

	// ──────────────────────────────────────────────
	// CLAUDE.md Configs (Free–$9)
	// ──────────────────────────────────────────────
	{
		slug: "solopreneur-starter",
		name: "Solopreneur Starter",
		tagline: "A CLAUDE.md for solo devs who ship fast and fix later",
		description:
			"A lightweight CLAUDE.md configuration for solo developers and indie hackers. Optimized for speed over ceremony: minimal PR process, fast commits, liberal use of TODOs, and pragmatic testing thresholds. Includes sensible defaults for TypeScript/Next.js projects with Vercel deployment.",
		category: "claude-configs",
		price: 0,
		stripePriceId: "price_clipmarts_solopreneur-starter",
		difficulty: "beginner",
		setupTime: "1 min",
		compatibility: ["claude-code"],
		tags: ["claude-md", "solo", "indie", "starter", "free", "typescript"],
		featured: false,
		isNew: false,
		contents: [
			"CLAUDE.md",
			"examples/next-js-setup.md",
			"examples/python-setup.md",
			"README.md",
		],
		previewCode: `# CLAUDE.md — Solopreneur Starter

## Project Context
Solo developer, shipping fast. Optimize for speed, not ceremony.

## Commands
- \`bun run dev\` — development server
- \`bun run build\` — production build (must pass before deploy)
- \`bun run lint\` — lint check

## Code Style
- TypeScript strict mode, no \`any\` unless truly unavoidable
- Prefer async/await over .then() chains
- Functions under 30 lines, files under 200 lines
- TODOs are fine — prefix with TODO(reason): so they are greppable

## Git
- Commit often, messages in imperative mood
- No PR process — commit directly to main
- Run build before every push`,
	},
	{
		slug: "enterprise-dev",
		name: "Enterprise Dev Config",
		tagline: "Guard rails for teams that need PR reviews and audit trails",
		description:
			"A comprehensive CLAUDE.md for engineering teams at companies with compliance requirements. Includes branch protection rules, PR template enforcement, commit signing expectations, security scanning gates, and documentation requirements. Covers monorepo conventions, service ownership, and incident response protocols.",
		category: "claude-configs",
		price: 9,
		stripePriceId: "price_clipmarts_enterprise-dev",
		industry: "engineering",
		difficulty: "advanced",
		setupTime: "5 min",
		compatibility: ["claude-code"],
		tags: [
			"claude-md",
			"enterprise",
			"compliance",
			"security",
			"monorepo",
			"team",
		],
		featured: false,
		isNew: false,
		contents: [
			"CLAUDE.md",
			"conventions/branch-strategy.md",
			"conventions/pr-template.md",
			"conventions/commit-signing.md",
			"conventions/service-ownership.md",
			"security/scanning-gates.md",
			"security/secret-handling.md",
			"templates/incident-report.md",
			"templates/design-doc.md",
			"README.md",
		],
		previewCode: `# CLAUDE.md — Enterprise Dev Config

## Branch Strategy
- \`main\` is protected — no direct commits
- Feature branches: \`feat/<ticket-id>-<description>\`
- Hotfix branches: \`fix/<ticket-id>-<description>\`
- All PRs require 1 approval + passing CI

## Security Requirements
- NEVER commit secrets, tokens, or API keys
- NEVER disable ESLint rules without team approval
- Run \`bun run security-scan\` before every PR
- Flag any new dependency additions for review

## PR Checklist (all must pass)
- [ ] Tests cover new code paths
- [ ] No TODO without a linked ticket
- [ ] CHANGELOG.md updated for user-facing changes
- [ ] API changes have migration guide`,
	},
	{
		slug: "content-creator-config",
		name: "Content Creator Config",
		tagline: "A CLAUDE.md tuned for writing, editing, and publishing workflows",
		description:
			"A CLAUDE.md configuration for non-technical users who primarily use Claude for writing and content work. Sets tone preferences, editing rules, format templates, and output conventions. Includes instructions for blog writing, email drafts, social media posts, and newsletter production.",
		category: "claude-configs",
		price: 0,
		stripePriceId: "price_clipmarts_content-creator-config",
		industry: "creative",
		difficulty: "beginner",
		setupTime: "1 min",
		compatibility: ["claude-code"],
		tags: [
			"claude-md",
			"writing",
			"content",
			"editing",
			"free",
			"non-technical",
		],
		featured: false,
		isNew: false,
		contents: [
			"CLAUDE.md",
			"templates/blog-post-format.md",
			"templates/newsletter-format.md",
			"templates/social-media-format.md",
			"examples/tone-examples.md",
			"README.md",
		],
		previewCode: `# CLAUDE.md — Content Creator Config

## Voice & Tone
- Write in first person, conversational tone
- Sound like a smart friend, not a corporate handbook
- Avoid: "leverage", "synergy", "deep dive", "at the end of the day"
- Prefer: short sentences, specific examples, concrete numbers

## Blog Posts
- Target length: 800-1200 words
- Structure: Hook > Context > 3 Key Points > Takeaway
- Every claim needs a supporting example or data point
- Include one personal anecdote per post

## Editing Rules
- First pass: cut 20% of the word count
- Remove every sentence that starts with "It is" or "There are"
- Replace jargon with plain English
- Read the final version out loud — if you stumble, rewrite`,
	},
	{
		slug: "data-science-config",
		name: "Data Science Config",
		tagline: "A CLAUDE.md for data science workflows with experiment tracking",
		description:
			"CLAUDE.md for data science workflows. Jupyter conventions, experiment tracking, model evaluation protocols, data versioning, and reproducibility requirements.",
		category: "claude-configs",
		price: 9,
		stripePriceId: "price_clipmarts_data-science-config",
		industry: "data-analytics",
		difficulty: "intermediate",
		setupTime: "3 min",
		compatibility: ["claude-code"],
		tags: [
			"claude-md",
			"data-science",
			"jupyter",
			"ml",
			"experiments",
			"reproducibility",
		],
		featured: false,
		isNew: false,
		contents: [
			"CLAUDE.md",
			"conventions/notebook-structure.md",
			"conventions/experiment-tracking.md",
			"conventions/data-versioning.md",
			"templates/experiment-log.md",
			"templates/model-card.md",
			"README.md",
		],
		previewCode: `# CLAUDE.md — Data Science Config

## Notebook Conventions
- One notebook per experiment, named: YYYY-MM-DD-experiment-name.ipynb
- First cell: imports and config (no magic numbers in code cells)
- Last cell: summary of results and next steps
- Clear all outputs before committing

## Experiment Tracking
- Log every run: parameters, metrics, artifacts
- Use MLflow or Weights & Biases for tracking
- Never overwrite previous experiment results
- Tag experiments: exploratory, validation, production

## Reproducibility Requirements
- Pin all package versions in requirements.txt
- Set random seeds: numpy, torch, sklearn
- Document data source, version, and access date
- Include data preprocessing steps in pipeline (not notebook)`,
	},
	{
		slug: "legal-writing-config",
		name: "Legal Writing Config",
		tagline: "A CLAUDE.md for legal document drafting with precision standards",
		description:
			"CLAUDE.md for legal document drafting. Citation formats, precision requirements, confidentiality protocols, document retention rules, and review checklists.",
		category: "claude-configs",
		price: 9,
		stripePriceId: "price_clipmarts_legal-writing-config",
		industry: "legal",
		difficulty: "intermediate",
		setupTime: "3 min",
		compatibility: ["claude-code"],
		tags: [
			"claude-md",
			"legal",
			"drafting",
			"citations",
			"confidentiality",
			"compliance",
		],
		featured: false,
		isNew: false,
		contents: [
			"CLAUDE.md",
			"conventions/citation-formats.md",
			"conventions/document-retention.md",
			"conventions/confidentiality.md",
			"checklists/contract-review.md",
			"checklists/memo-review.md",
			"templates/legal-memo.md",
			"README.md",
		],
		previewCode: `# CLAUDE.md — Legal Writing Config

## Precision Standards
- NEVER state legal conclusions without citing authority
- Use "may" for permissive, "shall" for mandatory, "must" for conditions
- Define every term on first use; add to Definitions section
- Avoid ambiguous pronouns — repeat the noun

## Citation Formats
- Cases: Party v. Party, Volume Reporter Page (Court Year)
- Statutes: Title U.S.C. Section Number
- Regulations: Title C.F.R. Section Number
- Always include pinpoint citations

## Confidentiality Protocol
- Mark all drafts: "PRIVILEGED AND CONFIDENTIAL"
- Never include client names in file names shared externally
- Redact PII before any document leaves the system
- Log all document access for audit trail`,
	},
	{
		slug: "devops-sre-config",
		name: "DevOps/SRE Config",
		tagline: "A CLAUDE.md for DevOps teams with incident and change management",
		description:
			"CLAUDE.md for DevOps/SRE teams. Incident severity levels, change management protocols, monitoring conventions, runbook standards, and on-call procedures.",
		category: "claude-configs",
		price: 0,
		stripePriceId: "price_clipmarts_devops-sre-config",
		industry: "engineering",
		difficulty: "intermediate",
		setupTime: "3 min",
		compatibility: ["claude-code"],
		tags: ["claude-md", "devops", "sre", "incidents", "monitoring", "free"],
		featured: false,
		isNew: false,
		contents: [
			"CLAUDE.md",
			"conventions/severity-levels.md",
			"conventions/change-management.md",
			"conventions/monitoring.md",
			"conventions/on-call.md",
			"templates/runbook.md",
			"templates/post-mortem.md",
			"README.md",
		],
		previewCode: `# CLAUDE.md — DevOps/SRE Config

## Incident Severity Levels
- **SEV1**: Complete outage, all users affected → page immediately
- **SEV2**: Partial outage, >10% users → page during business hours
- **SEV3**: Degraded, workaround exists → next business day
- **SEV4**: Cosmetic / minor → backlog

## Change Management
- All production changes require a change request
- Deploy windows: Tue-Thu, 10am-2pm (avoid Fridays)
- Rollback plan required before every deploy
- Feature flags for all new user-facing features

## Monitoring Conventions
- Every service must expose /health and /metrics
- Alert on symptoms (error rate), not causes (CPU)
- SLO: 99.9% availability, p99 latency < 500ms
- PagerDuty escalation: 5 min ack, 15 min response`,
	},
	{
		slug: "healthcare-compliance-config",
		name: "Healthcare Compliance Config",
		tagline: "A CLAUDE.md for healthcare development with HIPAA requirements",
		description:
			"CLAUDE.md for healthcare development. HIPAA data handling, PHI protection rules, audit logging requirements, encryption standards, and compliance checklists.",
		category: "claude-configs",
		price: 9,
		stripePriceId: "price_clipmarts_healthcare-compliance-config",
		industry: "healthcare",
		difficulty: "advanced",
		setupTime: "5 min",
		compatibility: ["claude-code"],
		tags: ["claude-md", "healthcare", "hipaa", "compliance", "phi", "security"],
		featured: false,
		isNew: false,
		contents: [
			"CLAUDE.md",
			"conventions/phi-handling.md",
			"conventions/encryption-standards.md",
			"conventions/audit-logging.md",
			"checklists/hipaa-compliance.md",
			"checklists/security-review.md",
			"templates/data-flow-diagram.md",
			"README.md",
		],
		previewCode: `# CLAUDE.md — Healthcare Compliance Config

## HIPAA Data Handling
- NEVER log, print, or store PHI in plaintext
- All PHI must be encrypted at rest (AES-256) and in transit (TLS 1.2+)
- Access to PHI requires role-based authorization
- De-identify data for development and testing environments

## Audit Logging Requirements
- Log all PHI access: who, what, when, why
- Logs must be immutable and retained for 6 years
- Include: user ID, action, resource, timestamp, IP address
- Alert on anomalous access patterns (bulk exports, off-hours)

## Code Review Checklist (healthcare-specific)
- [ ] No PHI in logs, error messages, or comments
- [ ] Encryption applied to all data at rest and in transit
- [ ] Access controls enforce minimum necessary principle
- [ ] Audit trail captures all data access events
- [ ] Data retention policies implemented correctly`,
	},

	// ──────────────────────────────────────────────
	// MCP Bundles ($19–$39)
	// ──────────────────────────────────────────────
	{
		slug: "productivity-mcp-bundle",
		name: "Productivity Stack",
		tagline: "Slack, Gmail, and Google Calendar wired together in one config",
		description:
			"A pre-configured bundle of MCP servers for productivity tools. Includes Slack (read/write channels, DMs, reactions), Gmail (read, compose, label, search), and Google Calendar (read events, create events, check availability). All servers tested together with shared auth scaffolding and a docker-compose for local development.",
		category: "mcp-bundles",
		price: 29,
		stripePriceId: "price_clipmarts_productivity-mcp-bundle",
		industry: "operations",
		difficulty: "intermediate",
		setupTime: "10 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["mcp", "slack", "gmail", "calendar", "productivity", "google"],
		featured: false,
		isNew: false,
		contents: [
			"mcp-servers.json",
			"servers/slack/config.json",
			"servers/slack/auth-setup.md",
			"servers/gmail/config.json",
			"servers/gmail/auth-setup.md",
			"servers/google-calendar/config.json",
			"servers/google-calendar/auth-setup.md",
			"docker-compose.yaml",
			"env.example",
			"scripts/setup.sh",
			"scripts/test-connections.sh",
			"README.md",
		],
		previewCode: `// mcp-servers.json
{
  "mcpServers": {
    "slack": {
      "command": "npx",
      "args": ["-y", "@mcp/slack-server"],
      "env": {
        "SLACK_BOT_TOKEN": "\${SLACK_BOT_TOKEN}",
        "SLACK_TEAM_ID": "\${SLACK_TEAM_ID}"
      }
    },
    "gmail": {
      "command": "npx",
      "args": ["-y", "@mcp/gmail-server"],
      "env": {
        "GMAIL_CREDENTIALS_PATH": "./credentials/gmail.json"
      }
    },
    "google-calendar": {
      "command": "npx",
      "args": ["-y", "@mcp/gcal-server"],
      "env": {
        "GCAL_CREDENTIALS_PATH": "./credentials/gcal.json"
      }
    }
  }
}`,
	},
	{
		slug: "developer-mcp-bundle",
		name: "Developer Stack",
		tagline: "GitHub, Linear, and Sentry connected so your agent can ship code",
		description:
			"A developer-focused MCP bundle connecting the tools you already use. GitHub (repos, issues, PRs, actions), Linear (issues, projects, cycles), and Sentry (errors, performance, releases). Pre-configured with scoped permissions so your agent can read issues, create PRs, and check error rates without admin access to anything.",
		category: "mcp-bundles",
		price: 39,
		stripePriceId: "price_clipmarts_developer-mcp-bundle",
		industry: "engineering",
		difficulty: "intermediate",
		setupTime: "10 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["mcp", "github", "linear", "sentry", "developer", "ci-cd"],
		featured: false,
		isNew: false,
		contents: [
			"mcp-servers.json",
			"servers/github/config.json",
			"servers/github/auth-setup.md",
			"servers/github/permissions.md",
			"servers/linear/config.json",
			"servers/linear/auth-setup.md",
			"servers/sentry/config.json",
			"servers/sentry/auth-setup.md",
			"docker-compose.yaml",
			"env.example",
			"scripts/setup.sh",
			"scripts/test-connections.sh",
			"README.md",
		],
		previewCode: `// mcp-servers.json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@mcp/github-server"],
      "env": {
        "GITHUB_TOKEN": "\${GITHUB_TOKEN}",
        "GITHUB_OWNER": "\${GITHUB_OWNER}"
      }
    },
    "linear": {
      "command": "npx",
      "args": ["-y", "@mcp/linear-server"],
      "env": {
        "LINEAR_API_KEY": "\${LINEAR_API_KEY}",
        "LINEAR_TEAM_ID": "\${LINEAR_TEAM_ID}"
      }
    },
    "sentry": {
      "command": "npx",
      "args": ["-y", "@mcp/sentry-server"],
      "env": {
        "SENTRY_AUTH_TOKEN": "\${SENTRY_AUTH_TOKEN}",
        "SENTRY_ORG": "\${SENTRY_ORG}"
      }
    }
  }
}`,
	},
	{
		slug: "research-mcp-bundle",
		name: "Research Stack",
		tagline: "Web search, PDF parsing, and database queries in a single bundle",
		description:
			"An MCP bundle for agents that do research and data work. Includes web search (Brave Search API), PDF document reader (extract text, tables, metadata), and database connector (PostgreSQL and SQLite). Lets your agent pull information from the web, read uploaded documents, and query your data -- all through standard MCP tool calls.",
		category: "mcp-bundles",
		price: 19,
		stripePriceId: "price_clipmarts_research-mcp-bundle",
		difficulty: "beginner",
		setupTime: "5 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["mcp", "web-search", "pdf", "database", "research", "sql"],
		featured: false,
		isNew: false,
		contents: [
			"mcp-servers.json",
			"servers/brave-search/config.json",
			"servers/brave-search/auth-setup.md",
			"servers/pdf-reader/config.json",
			"servers/pdf-reader/usage.md",
			"servers/database/config.json",
			"servers/database/auth-setup.md",
			"servers/database/schema-discovery.md",
			"docker-compose.yaml",
			"env.example",
			"scripts/setup.sh",
			"README.md",
		],
		previewCode: `// mcp-servers.json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@mcp/brave-search-server"],
      "env": {
        "BRAVE_API_KEY": "\${BRAVE_API_KEY}"
      }
    },
    "pdf-reader": {
      "command": "npx",
      "args": ["-y", "@mcp/pdf-reader-server"],
      "env": {
        "MAX_FILE_SIZE_MB": "50"
      }
    },
    "database": {
      "command": "npx",
      "args": ["-y", "@mcp/database-server"],
      "env": {
        "DATABASE_URL": "\${DATABASE_URL}",
        "READ_ONLY": "true"
      }
    }
  }
}`,
	},
	{
		slug: "sales-mcp-bundle",
		name: "Sales Stack",
		tagline: "HubSpot, Calendly, and email wired for CRM-driven outreach",
		description:
			"MCP servers: HubSpot (contacts, deals, pipelines), Calendly (scheduling), and email (outreach). Scoped permissions for CRM read/write.",
		category: "mcp-bundles",
		price: 29,
		stripePriceId: "price_clipmarts_sales-mcp-bundle",
		industry: "sales",
		difficulty: "intermediate",
		setupTime: "10 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["mcp", "hubspot", "calendly", "email", "sales", "crm"],
		featured: false,
		isNew: false,
		contents: [
			"mcp-servers.json",
			"servers/hubspot/config.json",
			"servers/hubspot/auth-setup.md",
			"servers/hubspot/permissions.md",
			"servers/calendly/config.json",
			"servers/calendly/auth-setup.md",
			"servers/email/config.json",
			"servers/email/auth-setup.md",
			"docker-compose.yaml",
			"env.example",
			"scripts/setup.sh",
			"scripts/test-connections.sh",
			"README.md",
		],
		previewCode: `// mcp-servers.json
{
  "mcpServers": {
    "hubspot": {
      "command": "npx",
      "args": ["-y", "@mcp/hubspot-server"],
      "env": {
        "HUBSPOT_ACCESS_TOKEN": "\${HUBSPOT_ACCESS_TOKEN}",
        "HUBSPOT_PORTAL_ID": "\${HUBSPOT_PORTAL_ID}"
      }
    },
    "calendly": {
      "command": "npx",
      "args": ["-y", "@mcp/calendly-server"],
      "env": {
        "CALENDLY_API_KEY": "\${CALENDLY_API_KEY}"
      }
    },
    "email": {
      "command": "npx",
      "args": ["-y", "@mcp/email-server"],
      "env": {
        "SMTP_HOST": "\${SMTP_HOST}",
        "SMTP_USER": "\${SMTP_USER}",
        "SMTP_PASS": "\${SMTP_PASS}"
      }
    }
  }
}`,
	},
	{
		slug: "finance-mcp-bundle",
		name: "Finance Stack",
		tagline: "QuickBooks, Plaid, and Google Sheets for financial data access",
		description:
			"MCP servers: QuickBooks (invoices, expenses), Plaid (bank connections), and spreadsheets (Google Sheets). Read-only financial data access.",
		category: "mcp-bundles",
		price: 29,
		stripePriceId: "price_clipmarts_finance-mcp-bundle",
		industry: "finance",
		difficulty: "intermediate",
		setupTime: "10 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["mcp", "quickbooks", "plaid", "finance", "banking", "sheets"],
		featured: true,
		isNew: true,
		contents: [
			"mcp-servers.json",
			"servers/quickbooks/config.json",
			"servers/quickbooks/auth-setup.md",
			"servers/quickbooks/permissions.md",
			"servers/plaid/config.json",
			"servers/plaid/auth-setup.md",
			"servers/google-sheets/config.json",
			"servers/google-sheets/auth-setup.md",
			"docker-compose.yaml",
			"env.example",
			"scripts/setup.sh",
			"scripts/test-connections.sh",
			"README.md",
		],
		previewCode: `// mcp-servers.json
{
  "mcpServers": {
    "quickbooks": {
      "command": "npx",
      "args": ["-y", "@mcp/quickbooks-server"],
      "env": {
        "QB_CLIENT_ID": "\${QB_CLIENT_ID}",
        "QB_CLIENT_SECRET": "\${QB_CLIENT_SECRET}",
        "QB_REALM_ID": "\${QB_REALM_ID}"
      }
    },
    "plaid": {
      "command": "npx",
      "args": ["-y", "@mcp/plaid-server"],
      "env": {
        "PLAID_CLIENT_ID": "\${PLAID_CLIENT_ID}",
        "PLAID_SECRET": "\${PLAID_SECRET}",
        "PLAID_ENV": "sandbox"
      }
    },
    "google-sheets": {
      "command": "npx",
      "args": ["-y", "@mcp/sheets-server"],
      "env": {
        "SHEETS_CREDENTIALS_PATH": "./credentials/sheets.json"
      }
    }
  }
}`,
	},
	{
		slug: "healthcare-mcp-bundle",
		name: "Healthcare Stack",
		tagline: "EHR connector, appointment scheduler, and secure messaging",
		description:
			"MCP servers: EHR connector (FHIR API), appointment scheduler, and secure messaging. HIPAA-compliant data handling.",
		category: "mcp-bundles",
		price: 39,
		stripePriceId: "price_clipmarts_healthcare-mcp-bundle",
		industry: "healthcare",
		difficulty: "advanced",
		setupTime: "15 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["mcp", "healthcare", "ehr", "fhir", "hipaa", "messaging"],
		featured: false,
		isNew: false,
		contents: [
			"mcp-servers.json",
			"servers/ehr-connector/config.json",
			"servers/ehr-connector/auth-setup.md",
			"servers/ehr-connector/fhir-resources.md",
			"servers/appointment-scheduler/config.json",
			"servers/appointment-scheduler/auth-setup.md",
			"servers/secure-messaging/config.json",
			"servers/secure-messaging/auth-setup.md",
			"servers/secure-messaging/encryption.md",
			"docker-compose.yaml",
			"env.example",
			"scripts/setup.sh",
			"scripts/test-connections.sh",
			"compliance/hipaa-checklist.md",
			"README.md",
		],
		previewCode: `// mcp-servers.json
{
  "mcpServers": {
    "ehr-connector": {
      "command": "npx",
      "args": ["-y", "@mcp/fhir-server"],
      "env": {
        "FHIR_BASE_URL": "\${FHIR_BASE_URL}",
        "FHIR_CLIENT_ID": "\${FHIR_CLIENT_ID}",
        "FHIR_CLIENT_SECRET": "\${FHIR_CLIENT_SECRET}"
      }
    },
    "appointment-scheduler": {
      "command": "npx",
      "args": ["-y", "@mcp/appointment-server"],
      "env": {
        "SCHEDULER_API_KEY": "\${SCHEDULER_API_KEY}"
      }
    },
    "secure-messaging": {
      "command": "npx",
      "args": ["-y", "@mcp/secure-msg-server"],
      "env": {
        "MSG_ENCRYPTION_KEY": "\${MSG_ENCRYPTION_KEY}",
        "HIPAA_COMPLIANT": "true"
      }
    }
  }
}`,
	},
	{
		slug: "analytics-mcp-bundle",
		name: "Analytics Stack",
		tagline: "BigQuery, dbt, and Metabase for warehouse-to-dashboard analytics",
		description:
			"MCP servers: BigQuery (warehouse queries), dbt (transformations), and Metabase (dashboards). Read-only analytics access.",
		category: "mcp-bundles",
		price: 29,
		stripePriceId: "price_clipmarts_analytics-mcp-bundle",
		industry: "data-analytics",
		difficulty: "intermediate",
		setupTime: "10 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["mcp", "bigquery", "dbt", "metabase", "analytics", "data-warehouse"],
		featured: false,
		isNew: false,
		contents: [
			"mcp-servers.json",
			"servers/bigquery/config.json",
			"servers/bigquery/auth-setup.md",
			"servers/bigquery/permissions.md",
			"servers/dbt/config.json",
			"servers/dbt/auth-setup.md",
			"servers/metabase/config.json",
			"servers/metabase/auth-setup.md",
			"docker-compose.yaml",
			"env.example",
			"scripts/setup.sh",
			"scripts/test-connections.sh",
			"README.md",
		],
		previewCode: `// mcp-servers.json
{
  "mcpServers": {
    "bigquery": {
      "command": "npx",
      "args": ["-y", "@mcp/bigquery-server"],
      "env": {
        "GCP_PROJECT_ID": "\${GCP_PROJECT_ID}",
        "GCP_CREDENTIALS_PATH": "./credentials/gcp.json",
        "BQ_DATASET": "\${BQ_DATASET}"
      }
    },
    "dbt": {
      "command": "npx",
      "args": ["-y", "@mcp/dbt-server"],
      "env": {
        "DBT_PROJECT_DIR": "\${DBT_PROJECT_DIR}",
        "DBT_PROFILES_DIR": "\${DBT_PROFILES_DIR}"
      }
    },
    "metabase": {
      "command": "npx",
      "args": ["-y", "@mcp/metabase-server"],
      "env": {
        "METABASE_URL": "\${METABASE_URL}",
        "METABASE_API_KEY": "\${METABASE_API_KEY}"
      }
    }
  }
}`,
	},
	{
		slug: "hr-mcp-bundle",
		name: "HR Stack",
		tagline: "Greenhouse, BambooHR, and Slack for recruiting and people ops",
		description:
			"MCP servers: Greenhouse (ATS), BambooHR (HRIS), and Slack (team communications). Candidate and employee data access.",
		category: "mcp-bundles",
		price: 29,
		stripePriceId: "price_clipmarts_hr-mcp-bundle",
		industry: "hr",
		difficulty: "intermediate",
		setupTime: "10 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["mcp", "greenhouse", "bamboohr", "slack", "hr", "recruiting"],
		featured: false,
		isNew: false,
		contents: [
			"mcp-servers.json",
			"servers/greenhouse/config.json",
			"servers/greenhouse/auth-setup.md",
			"servers/greenhouse/permissions.md",
			"servers/bamboohr/config.json",
			"servers/bamboohr/auth-setup.md",
			"servers/slack/config.json",
			"servers/slack/auth-setup.md",
			"docker-compose.yaml",
			"env.example",
			"scripts/setup.sh",
			"scripts/test-connections.sh",
			"README.md",
		],
		previewCode: `// mcp-servers.json
{
  "mcpServers": {
    "greenhouse": {
      "command": "npx",
      "args": ["-y", "@mcp/greenhouse-server"],
      "env": {
        "GREENHOUSE_API_KEY": "\${GREENHOUSE_API_KEY}",
        "GREENHOUSE_ON_BEHALF_OF": "\${GREENHOUSE_USER_ID}"
      }
    },
    "bamboohr": {
      "command": "npx",
      "args": ["-y", "@mcp/bamboohr-server"],
      "env": {
        "BAMBOO_API_KEY": "\${BAMBOO_API_KEY}",
        "BAMBOO_SUBDOMAIN": "\${BAMBOO_SUBDOMAIN}"
      }
    },
    "slack": {
      "command": "npx",
      "args": ["-y", "@mcp/slack-server"],
      "env": {
        "SLACK_BOT_TOKEN": "\${SLACK_BOT_TOKEN}",
        "SLACK_TEAM_ID": "\${SLACK_TEAM_ID}"
      }
    }
  }
}`,
	},

	// ──────────────────────────────────────────────
	// Workflow Recipes (Free–$19)
	// ──────────────────────────────────────────────
	{
		slug: "one-person-agency",
		name: "One-Person Agency",
		tagline: "Full client engagement automation for solo consultants",
		description:
			"Full client engagement automation for solo consultants. From lead intake to project delivery to invoicing, this workflow handles the entire client lifecycle so you can focus on the actual work.",
		category: "workflow-recipes",
		price: 0,
		stripePriceId: "price_clipmarts_one-person-agency",
		industry: "operations",
		difficulty: "intermediate",
		setupTime: "5 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["workflow", "solo", "consulting", "freelance", "automation", "free"],
		featured: false,
		isNew: false,
		contents: ["workflow.yaml", "README.md"],
		previewCode: `# workflow.yaml
name: one-person-agency
description: Client engagement automation for solo consultants

stages:
  - id: lead-intake
    trigger: form.submitted
    actions:
      - qualify-lead
      - send-acknowledgment
      - schedule-discovery-call

  - id: proposal
    trigger: discovery-call.completed
    actions:
      - generate-proposal
      - send-for-review
      - track-response

  - id: delivery
    trigger: proposal.accepted
    actions:
      - create-project-workspace
      - set-milestones
      - begin-work`,
	},
	{
		slug: "lead-to-close",
		name: "Lead to Close",
		tagline: "End-to-end sales workflow from lead capture to deal close",
		description:
			"End-to-end sales workflow from lead capture to deal close. Lead scoring, outreach sequencing, meeting booking, proposal generation, negotiation support, and close tracking.",
		category: "workflow-recipes",
		price: 19,
		stripePriceId: "price_clipmarts_lead-to-close",
		industry: "sales",
		difficulty: "intermediate",
		setupTime: "5 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["workflow", "sales", "leads", "pipeline", "closing", "outreach"],
		featured: true,
		isNew: true,
		contents: [
			"workflow.yaml",
			"stages/lead-scoring.md",
			"stages/outreach-sequence.md",
			"stages/proposal-generation.md",
			"stages/negotiation.md",
			"templates/proposal.md",
			"README.md",
		],
		previewCode: `# workflow.yaml
name: lead-to-close
description: End-to-end sales workflow

stages:
  - id: capture
    trigger: lead.created
    actions:
      - enrich-lead-data
      - score-lead
      - route-to-rep

  - id: outreach
    trigger: lead.scored
    filter: score >= 70
    actions:
      - research-prospect
      - write-personalized-email
      - schedule-follow-ups

  - id: meeting
    trigger: reply.positive
    actions:
      - book-discovery-call
      - prepare-deck
      - send-calendar-invite

  - id: close
    trigger: proposal.sent
    actions:
      - track-engagement
      - handle-objections
      - send-contract`,
	},
	{
		slug: "bug-to-deploy",
		name: "Bug to Deploy",
		tagline: "Bug fix workflow from report to production deploy",
		description:
			"Bug fix workflow from report to production deploy. Triage, reproduction, root cause analysis, fix implementation, code review, staging verification, and production deploy.",
		category: "workflow-recipes",
		price: 14,
		stripePriceId: "price_clipmarts_bug-to-deploy",
		industry: "engineering",
		difficulty: "intermediate",
		setupTime: "3 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["workflow", "bugs", "deployment", "engineering", "ci-cd", "hotfix"],
		featured: false,
		isNew: false,
		contents: [
			"workflow.yaml",
			"stages/triage.md",
			"stages/reproduction.md",
			"stages/fix-implementation.md",
			"stages/deploy.md",
			"templates/bug-report.md",
			"README.md",
		],
		previewCode: `# workflow.yaml
name: bug-to-deploy
description: Bug fix from report to production

stages:
  - id: triage
    trigger: bug.reported
    actions:
      - classify-severity
      - assign-owner
      - set-sla-timer

  - id: investigate
    trigger: bug.assigned
    actions:
      - reproduce-locally
      - identify-root-cause
      - write-failing-test

  - id: fix
    trigger: root-cause.identified
    actions:
      - implement-fix
      - verify-test-passes
      - open-pull-request

  - id: deploy
    trigger: pr.approved
    actions:
      - merge-to-main
      - deploy-to-staging
      - verify-staging
      - deploy-to-production`,
	},
	{
		slug: "hire-to-onboard",
		name: "Hire to Onboard",
		tagline: "Full hiring workflow from job posting to day-one onboarding",
		description:
			"Full hiring workflow from job posting to day-one onboarding. Job creation, sourcing, screening, interviews, offer, background check, and onboarding setup.",
		category: "workflow-recipes",
		price: 19,
		stripePriceId: "price_clipmarts_hire-to-onboard",
		industry: "hr",
		difficulty: "intermediate",
		setupTime: "5 min",
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"workflow",
			"hiring",
			"onboarding",
			"hr",
			"recruiting",
			"interviews",
		],
		featured: false,
		isNew: false,
		contents: [
			"workflow.yaml",
			"stages/job-posting.md",
			"stages/screening.md",
			"stages/interviewing.md",
			"stages/onboarding.md",
			"templates/offer-letter.md",
			"templates/onboarding-checklist.md",
			"README.md",
		],
		previewCode: `# workflow.yaml
name: hire-to-onboard
description: Full hiring pipeline to day-one onboarding

stages:
  - id: post
    trigger: role.approved
    actions:
      - create-job-posting
      - publish-to-boards
      - set-up-ats-pipeline

  - id: screen
    trigger: application.received
    actions:
      - parse-resume
      - score-against-requirements
      - send-assessment

  - id: interview
    trigger: screening.passed
    actions:
      - schedule-interviews
      - send-prep-materials
      - collect-feedback

  - id: onboard
    trigger: offer.accepted
    actions:
      - create-accounts
      - assign-buddy
      - schedule-day-one`,
	},
	{
		slug: "invoice-to-reconcile",
		name: "Invoice to Reconcile",
		tagline: "Invoice processing from receipt to bank reconciliation",
		description:
			"Invoice processing workflow from receipt to reconciliation. Invoice capture, data extraction, approval routing, payment processing, and bank reconciliation.",
		category: "workflow-recipes",
		price: 14,
		stripePriceId: "price_clipmarts_invoice-to-reconcile",
		industry: "finance",
		difficulty: "intermediate",
		setupTime: "3 min",
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"workflow",
			"invoicing",
			"finance",
			"reconciliation",
			"payments",
			"accounting",
		],
		featured: false,
		isNew: false,
		contents: [
			"workflow.yaml",
			"stages/capture.md",
			"stages/approval.md",
			"stages/payment.md",
			"stages/reconciliation.md",
			"templates/invoice-template.md",
			"README.md",
		],
		previewCode: `# workflow.yaml
name: invoice-to-reconcile
description: Invoice processing to bank reconciliation

stages:
  - id: capture
    trigger: invoice.received
    actions:
      - extract-invoice-data
      - validate-vendor
      - categorize-expense

  - id: approve
    trigger: invoice.categorized
    actions:
      - route-to-approver
      - check-budget-remaining
      - flag-duplicates

  - id: pay
    trigger: invoice.approved
    actions:
      - schedule-payment
      - record-in-ledger
      - send-confirmation

  - id: reconcile
    trigger: payment.cleared
    actions:
      - match-bank-transaction
      - update-cash-position
      - flag-variances`,
	},
	{
		slug: "ticket-to-resolution",
		name: "Ticket to Resolution",
		tagline: "Support ticket workflow from creation to customer satisfaction",
		description:
			"Support ticket workflow from creation to resolution. Auto-categorization, priority assignment, agent routing, response drafting, escalation, and satisfaction survey.",
		category: "workflow-recipes",
		price: 9,
		stripePriceId: "price_clipmarts_ticket-to-resolution",
		industry: "customer-success",
		difficulty: "beginner",
		setupTime: "3 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["workflow", "support", "tickets", "customer-success", "helpdesk"],
		featured: false,
		isNew: false,
		contents: [
			"workflow.yaml",
			"stages/categorization.md",
			"stages/routing.md",
			"stages/resolution.md",
			"templates/response-templates.md",
			"templates/satisfaction-survey.md",
			"README.md",
		],
		previewCode: `# workflow.yaml
name: ticket-to-resolution
description: Support ticket from creation to resolution

stages:
  - id: intake
    trigger: ticket.created
    actions:
      - auto-categorize
      - assign-priority
      - check-known-issues

  - id: route
    trigger: ticket.categorized
    actions:
      - match-to-agent
      - draft-initial-response
      - set-sla-timer

  - id: resolve
    trigger: agent.assigned
    actions:
      - investigate-issue
      - draft-resolution
      - apply-fix

  - id: close
    trigger: resolution.confirmed
    actions:
      - send-satisfaction-survey
      - update-knowledge-base
      - close-ticket`,
	},
	{
		slug: "content-calendar-to-publish",
		name: "Content Calendar to Publish",
		tagline:
			"Content workflow from calendar planning to multi-channel distribution",
		description:
			"Content workflow from calendar planning to publication. Topic ideation, content brief, drafting, editing, approval, scheduling, and distribution across channels.",
		category: "workflow-recipes",
		price: 14,
		stripePriceId: "price_clipmarts_content-calendar-to-publish",
		industry: "marketing",
		difficulty: "intermediate",
		setupTime: "5 min",
		compatibility: ["paperclip", "claude-code"],
		tags: [
			"workflow",
			"content",
			"marketing",
			"publishing",
			"calendar",
			"distribution",
		],
		featured: false,
		isNew: false,
		contents: [
			"workflow.yaml",
			"stages/ideation.md",
			"stages/drafting.md",
			"stages/editing.md",
			"stages/distribution.md",
			"templates/content-brief.md",
			"templates/editorial-calendar.md",
			"README.md",
		],
		previewCode: `# workflow.yaml
name: content-calendar-to-publish
description: Content pipeline from planning to publication

stages:
  - id: plan
    trigger: calendar.week-start
    actions:
      - review-content-calendar
      - assign-topics-to-writers
      - create-content-briefs

  - id: draft
    trigger: brief.assigned
    actions:
      - research-topic
      - write-first-draft
      - add-images-and-links

  - id: edit
    trigger: draft.submitted
    actions:
      - copy-edit
      - seo-optimize
      - get-approval

  - id: publish
    trigger: content.approved
    actions:
      - schedule-publication
      - distribute-to-channels
      - track-performance`,
	},
];
