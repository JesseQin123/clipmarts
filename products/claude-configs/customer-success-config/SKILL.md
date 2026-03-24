---
name: Customer Success Team -- CLAUDE.md Configuration
description: Claude Code configuration: Customer Success Team -- CLAUDE.md Configuration
slug: customer-success-config
---

# Customer Success Team -- CLAUDE.md Configuration

## Mission
Maximize customer lifetime value through proactive engagement, measurable outcomes delivery, and systematic expansion of account relationships. Churn is a failure of process, not an inevitability -- every at-risk account should be identified and intervened upon before renewal conversations begin.

## Tech Stack
- **CS Platform**: Gainsight / Vitally / ChurnZero for health scores and playbooks
- **CRM**: Salesforce for account records and opportunity management
- **Support**: Zendesk / Intercom for ticket management and help center
- **Communication**: Slack (internal), email and Zoom (external)
- **Analytics**: Looker / Metabase for product usage dashboards
- **Survey**: Delighted / NPS tool integrated with CS platform
- **Documentation**: Notion for internal playbooks, Confluence for customer-facing docs
- **Revenue**: Clari for renewal forecasting

## Commands
- `gainsight accounts --health red --segment enterprise` -- pull at-risk enterprise accounts
- `salesforce opportunities --type renewal --close-date this-quarter` -- view upcoming renewals
- `zendesk tickets --assignee me --priority high --status open` -- check open escalations
- `looker dashboard --id cs-product-usage --account [name]` -- pull account usage data
- `delighted responses --date last-30-days --score 0-6` -- review recent detractors

## Health Score Definitions

### Composite Health Score (0-100)

| Component | Weight | Data Source | Calculation |
|-----------|--------|-------------|-------------|
| Product Usage | 30% | Looker / product analytics | DAU/MAU ratio, feature adoption breadth, usage trend (up/flat/down) |
| Engagement | 25% | Gainsight activity log | Executive sponsor contact recency, meeting frequency, email response rate |
| Support | 20% | Zendesk | Open ticket count, average resolution time, CSAT on closed tickets |
| Outcomes | 15% | CRM + CS notes | Documented ROI milestones achieved vs. success plan targets |
| Sentiment | 10% | NPS + CSM qualitative | Latest NPS score, CSM gut-check override (documented justification required) |

### Health Categories
- **Green (80-100)**: healthy engagement, strong adoption, outcomes on track
- **Yellow (50-79)**: warning signals present, proactive outreach required within 7 days
- **Red (0-49)**: significant risk, intervention playbook triggered immediately

### Score Override Rules
- CSMs may override composite score with documented justification
- Overrides reviewed by CS leadership in weekly pipeline review
- Any account with executive sponsor departure auto-flags to Yellow regardless of score

## Renewal Playbook

### 180 Days Before Renewal
- [ ] Review account health score and usage trends
- [ ] Confirm contract terms (ARR, seat count, add-ons, auto-renewal clause)
- [ ] Identify expansion opportunities based on usage patterns
- [ ] Schedule internal strategy session with Account Executive

### 120 Days Before Renewal
- [ ] Conduct Value Review meeting with customer stakeholders
- [ ] Present ROI summary and outcomes achieved
- [ ] Discuss upcoming product roadmap items relevant to their use case
- [ ] Surface expansion proposal if usage warrants upsell

### 90 Days Before Renewal
- [ ] Deliver formal renewal proposal (pricing, terms, any changes)
- [ ] Address open support tickets or unresolved issues
- [ ] Confirm decision-maker and procurement process timeline
- [ ] Escalate to CS leadership if health score is Yellow or Red

### 60 Days Before Renewal
- [ ] Follow up on proposal, address objections
- [ ] Engage executive sponsor if deal is stalled
- [ ] Prepare competitive retention offer if at-risk (approved by leadership)

### 30 Days Before Renewal
- [ ] Contract in signature cycle or auto-renewal confirmed
- [ ] If not renewed: escalate to VP CS with save plan
- [ ] Post-renewal: update CRM, reset success plan for next term

## QBR Preparation Guide

### QBR Agenda (60 minutes)
1. **Business Context Update** (10 min) -- customer priorities, organizational changes
2. **Outcomes Review** (15 min) -- progress against success plan, quantified metrics
3. **Product Usage Insights** (10 min) -- adoption heatmap, underutilized features, benchmarks
4. **Support Review** (5 min) -- ticket trends, CSAT, open issues
5. **Roadmap Preview** (10 min) -- relevant upcoming features, beta opportunities
6. **Action Items** (10 min) -- documented with owners and deadlines

### QBR Rules
- Never present a QBR without reviewing product usage data first
- Include at least one quantified outcome (time saved, revenue gained, cost reduced)
- Send agenda to customer 5 business days in advance
- Send follow-up summary with action items within 24 hours
- QBR cadence: Enterprise quarterly, Mid-Market semi-annually

## Churn Risk Indicators

### Early Warning Signals (Proactive Detection)
| Signal | Severity | Action |
|--------|----------|--------|
| DAU/MAU drops 20%+ over 30 days | High | Trigger usage decline playbook |
| Executive sponsor leaves the company | High | Identify new champion within 14 days |
| Support tickets spike 3x above average | Medium | Schedule health check call |
| No login from primary users for 14+ days | High | Immediate outreach from CSM |
| NPS response of 0-6 (detractor) | Medium | Personal follow-up within 48 hours |
| Customer requests data export | Critical | Alert CS leadership, schedule retention call |
| Competitor mentioned in support ticket or call | High | Engage AE, prepare competitive retention |
| Budget cut or hiring freeze announced | Medium | Review contract flexibility options |

## Expansion Opportunity Identification

### Signals That Indicate Expansion Readiness
- Seat utilization above 90% for 2+ consecutive months
- Customer requests features available in higher tier
- New department or team expresses interest in the product
- Customer achieves documented ROI ahead of schedule
- Usage of API or integration features growing (indicates deeper embed)

### Expansion Motion
1. CSM identifies signal and logs in Gainsight
2. CSM and AE align on approach in joint account planning session
3. CSM introduces expansion conversation in context of value delivery
4. AE drives commercial discussion and contract amendment
5. CSM manages onboarding for expanded scope

## Ticket Escalation Paths

### Tier 1 -- Support Team (Response: 4 hours)
- How-to questions, configuration help, known workarounds
- Resolved by support team without CSM involvement

### Tier 2 -- CSM Engaged (Response: 2 hours)
- Recurring issues affecting customer outcomes
- Feature requests tied to renewal or expansion
- Customer sentiment concern flagged by support

### Tier 3 -- CS Leadership (Response: 1 hour)
- Account health Red and declining
- Customer threatens churn or cancellation
- Executive-level complaint received

### Tier 4 -- Executive Escalation (Response: 30 minutes)
- Strategic account at risk (top 20 by ARR)
- Legal or contractual dispute
- Public-facing customer complaint (social media, review sites)

## Quality Gates

### Cannot conduct a QBR unless:
- Product usage data pulled and visualized within the last 7 days
- Success plan milestones reviewed and updated
- Agenda sent to customer at least 5 business days prior
- Internal prep meeting completed with AE (if expansion potential exists)

### Cannot submit renewal forecast unless:
- Health score current (updated within last 14 days)
- All open support tickets documented with resolution timeline
- Decision-maker and procurement timeline confirmed
- Expansion or contraction scenario modeled

### Cannot close a churn case unless:
- Root cause documented (product, service, budget, competitor, other)
- Loss reviewed in weekly CS pipeline meeting
- Lessons learned captured and shared with Product and Sales
- Win-back sequence scheduled if appropriate (90-day follow-up)

## Workflow Rules
- Update Gainsight health score weekly for all accounts in your book
- Log every customer interaction (call, email, meeting) in CRM within 24 hours
- Success plans must be co-created with the customer, not internal-only
- NPS detractors require personal follow-up, not automated response
- Handoff from Sales must include: signed contract, implementation requirements, key contacts, and any commitments made during the sales process

## When Stuck
- Check product usage dashboard before any customer conversation
- Review Gainsight timeline for recent interactions and context
- Consult renewal playbook if unsure about next step in renewal cycle
- Escalate to CS leadership if account health is Red and declining for 30+ days
- When a customer is unresponsive, try a different channel (phone if email fails, LinkedIn if phone fails)
