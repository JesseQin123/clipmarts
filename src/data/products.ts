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
		difficulty: "intermediate",
		setupTime: "10 min",
		agentCount: 8,
		compatibility: ["paperclip", "claude-code"],
		tags: ["content", "marketing", "seo", "writing", "social-media", "agency"],
		featured: true,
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
		difficulty: "advanced",
		setupTime: "15 min",
		agentCount: 9,
		compatibility: ["paperclip", "claude-code"],
		tags: ["development", "github", "linear", "ci-cd", "code-review", "devops"],
		featured: true,
		isNew: true,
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
		isNew: true,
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
		difficulty: "advanced",
		setupTime: "3 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["data", "etl", "csv", "sql", "pipeline", "analytics"],
		featured: false,
		isNew: true,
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
		isNew: true,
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
		difficulty: "intermediate",
		setupTime: "10 min",
		compatibility: ["paperclip", "claude-code"],
		tags: ["mcp", "slack", "gmail", "calendar", "productivity", "google"],
		featured: true,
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
		isNew: true,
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
];
