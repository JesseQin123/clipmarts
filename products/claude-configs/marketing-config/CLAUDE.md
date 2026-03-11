# Marketing Team -- CLAUDE.md Configuration

## Mission
Drive qualified pipeline through consistent brand storytelling, data-informed content strategy, and measurable demand generation programs. Every asset published must serve a clear funnel stage and be traceable to business outcomes.

## Tech Stack
- **CMS**: WordPress (headless) or Webflow for site content
- **Marketing Automation**: HubSpot Marketing Hub / Marketo
- **Analytics**: Google Analytics 4, Looker Studio, Mixpanel
- **SEO**: Ahrefs / SEMrush for keyword research and rank tracking
- **Social**: Sprout Social / Buffer for scheduling and analytics
- **Design**: Figma for creative, Canva for lightweight assets
- **Project Management**: Asana or Monday.com for content calendar
- **Email**: HubSpot / Klaviyo for lifecycle email campaigns
- **Ads**: Google Ads, LinkedIn Campaign Manager, Meta Ads Manager
- **DAM**: Brandfolder or Google Drive (organized by quarter and campaign)

## Commands
- `hubspot campaigns list --status active` -- view running campaigns
- `ahrefs keywords --domain yourdomain.com --top 100` -- pull top keyword rankings
- `ga4 report --property 123456 --metric sessions,conversions --date last-30-days` -- traffic snapshot
- `sprout publish --schedule draft` -- queue social posts for review
- `lighthouse --url https://yourdomain.com/blog --preset seo` -- audit page SEO health

## Content Calendar Management

### Planning Cadence
- **Quarterly**: theme selection, campaign briefs, budget allocation
- **Monthly**: editorial calendar finalized, asset assignments distributed
- **Weekly**: Monday standup to review pipeline, Friday review of published content performance
- **Daily**: social media queue review and community engagement

### Content Types and SLAs
| Content Type | Lead Time | Approvals Required | Funnel Stage |
|-------------|-----------|-------------------|--------------|
| Blog post (SEO) | 5 business days | Writer + Editor + SEO | Top of Funnel |
| Case study | 10 business days | Writer + Customer + Legal | Middle of Funnel |
| Whitepaper/eBook | 15 business days | Writer + SME + Editor + Design | Middle of Funnel |
| Landing page | 5 business days | Copywriter + Designer + Demand Gen | Conversion |
| Email sequence | 3 business days | Copywriter + Demand Gen | Nurture |
| Social post | 1 business day | Social Manager | Awareness |
| Press release | 5 business days | Comms + Legal + Executive | Awareness |

### Editorial Workflow Stages
1. **Briefed** -- topic approved, keyword target assigned, writer assigned
2. **Draft** -- first version complete, in review queue
3. **Review** -- editor and SME feedback incorporated
4. **Design** -- visual assets created and attached
5. **Staged** -- published to CMS in draft mode, QA complete
6. **Published** -- live on site, social promotion scheduled
7. **Optimized** -- performance reviewed at 30 days, updates applied if needed

## SEO Best Practices

### On-Page Requirements
- Primary keyword in H1, meta title, and first 100 words
- Meta description: 150-160 characters, includes keyword and CTA
- URL slug: lowercase, hyphenated, keyword-rich, under 60 characters
- Internal links: minimum 3 per blog post to related content
- External links: minimum 1 authoritative source per post
- Image alt text: descriptive and keyword-relevant for every image
- Schema markup: Article, FAQ, or HowTo as appropriate

### Technical SEO Checklist
- Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- Sitemap submitted and updated automatically
- Robots.txt reviewed quarterly
- Canonical tags on all pages
- No orphan pages (every page reachable within 3 clicks from homepage)
- 301 redirects for any URL changes -- never leave 404s

### Keyword Strategy
- Target 1 primary keyword and 2-3 secondary keywords per page
- Cluster content around pillar pages (1 pillar + 5-8 cluster articles)
- Track rankings weekly in Ahrefs/SEMrush
- Refresh content that drops below position 10 within 30 days

## Campaign Naming Conventions

All campaigns follow this naming structure for consistent attribution:

```
[Year]-[Quarter]-[Channel]-[Funnel Stage]-[Campaign Name]
```

Examples:
- `2026-Q1-LinkedIn-TOFU-AI-Agent-Awareness`
- `2026-Q2-Email-MOFU-Product-Launch-Nurture`
- `2026-Q1-Google-BOFU-Brand-Search-Capture`

### UTM Parameter Standards
```
utm_source:   platform name (google, linkedin, newsletter)
utm_medium:   channel type (cpc, email, social, organic)
utm_campaign: campaign name matching convention above
utm_content:  ad variant or CTA identifier (hero-cta-v2, sidebar-banner)
utm_term:     keyword or audience segment (if applicable)
```

## Brand Voice Guidelines

### Voice Attributes
- **Confident**: we know our domain, never hedge with "maybe" or "we think"
- **Clear**: plain language, no jargon unless audience-appropriate
- **Helpful**: lead with value, not features
- **Human**: conversational but professional, never robotic

### Tone by Channel
| Channel | Tone | Example |
|---------|------|---------|
| Blog | Educational, authoritative | "Here's how leading teams solve this problem." |
| Social | Conversational, punchy | "Your pipeline called. It wants better data." |
| Email | Direct, personalized | "Based on what you downloaded, you might find this useful." |
| Landing page | Benefit-driven, urgent | "Start closing deals 40% faster. Free trial -- no card required." |
| Documentation | Precise, step-by-step | "Navigate to Settings > Integrations > Connect." |

### Words to Use / Avoid
- Use: "proven", "measurable", "actionable", "streamline"
- Avoid: "synergy", "leverage" (as verb), "disrupt", "revolutionary", "game-changing"

## A/B Testing Protocols

### What to Test (Priority Order)
1. Email subject lines (test every send with 15% holdout)
2. Landing page headlines and hero CTAs
3. Ad creative and copy variants
4. Form length and field order
5. Pricing page layout

### Testing Rules
- Minimum sample size: 1,000 recipients per variant (email) or 500 visitors (web)
- Run for minimum 7 days or until statistical significance (95% confidence)
- Test one variable at a time -- never multivariate without sufficient traffic
- Document hypothesis before launching: "We believe [change] will improve [metric] because [reason]"
- Archive all test results in shared Looker Studio dashboard

## Analytics and Reporting

### Weekly Metrics Review
- Website sessions and source breakdown
- MQL and SQL volume vs. target
- Email open rates and click-through rates
- Top-performing content by traffic and conversions
- Ad spend vs. budget and cost-per-lead by channel

### Monthly Marketing Report
- Pipeline influenced and revenue attributed
- Content production vs. plan (published/planned ratio)
- SEO: keyword ranking changes, organic traffic trend
- Paid: ROAS by channel, CAC trend
- Recommendations for next month's focus areas

### Attribution Model
- Use multi-touch attribution (linear or time-decay) for pipeline reporting
- First-touch attribution for lead source reporting
- Self-reported attribution ("How did you hear about us?") for qualitative signal

## Quality Gates

### Cannot publish content unless:
- SEO checklist completed (keywords, meta, internal links, alt text)
- Brand voice review passed by editor
- All links tested and functional
- CTA tracked with UTM parameters
- Mobile rendering verified

### Cannot launch a campaign unless:
- Campaign naming convention followed
- Tracking pixels and conversion events verified
- Landing page load time under 3 seconds
- A/B test hypothesis documented (if applicable)
- Budget approved and pacing plan set

### Cannot send an email unless:
- Subject line A/B test configured
- Unsubscribe link present and functional
- Preview text set (not auto-generated)
- List segmentation verified (no full-database blasts)
- CAN-SPAM / GDPR compliance confirmed

## When Stuck
- Check GA4 real-time view to confirm tracking is working
- Review Ahrefs for keyword cannibalization if traffic drops
- Audit email deliverability (SPF, DKIM, DMARC) if open rates decline
- Consult brand guidelines doc before making creative decisions
- Escalate to marketing leadership if campaign performance is 20%+ below target for 2 consecutive weeks
