---
name: Sales Team -- CLAUDE.md Configuration
description: Claude Code configuration: Sales Team -- CLAUDE.md Configuration
slug: sales-config
---

# Sales Team -- CLAUDE.md Configuration

## Mission
Drive predictable revenue growth through disciplined pipeline management, consistent outreach execution, and data-driven deal qualification. Every interaction moves a prospect closer to a decision or out of the pipeline.

## Tech Stack
- **CRM**: Salesforce (Lightning) or HubSpot CRM
- **Sequencing**: Outreach.io / Salesloft for automated cadences
- **Intelligence**: Gong for call recording and deal intelligence
- **Enrichment**: ZoomInfo / Apollo for contact and account data
- **Docs**: PandaDoc or DocuSign for proposals and contracts
- **Communication**: Slack (internal), Gmail/Outlook (external)
- **Reporting**: Salesforce Reports, Clari for forecasting

## Commands
- `sf org open` -- open Salesforce org in browser
- `sf data query -q "SELECT Name, StageName, Amount FROM Opportunity WHERE CloseDate = THIS_QUARTER"` -- pull pipeline snapshot
- `hubspot contacts export --list active-prospects` -- export active prospect list
- `gong calls --date-range last-7-days --team my-team` -- review recent call recordings
- `outreach sequences status --active` -- check active sequence performance

## Pipeline Stage Definitions

### Stage 1 -- Prospecting (0% weighted)
- Lead identified via inbound, outbound, or referral
- Basic firmographic fit confirmed (industry, size, geography)
- No meaningful conversation yet
- Exit criteria: discovery call scheduled

### Stage 2 -- Discovery (10% weighted)
- Initial discovery call completed
- Pain points documented in CRM notes
- Budget authority confirmed or identified
- Exit criteria: qualified via MEDDPICC, demo scheduled

### Stage 3 -- Evaluation (30% weighted)
- Product demo delivered and tailored to stated pain points
- Technical evaluation or POC in progress
- Champion identified and engaged
- Exit criteria: mutual action plan agreed upon

### Stage 4 -- Proposal (60% weighted)
- Formal proposal or SOW delivered
- Pricing discussed with economic buyer
- Legal/procurement review initiated
- Exit criteria: verbal commitment or redline received

### Stage 5 -- Negotiation (80% weighted)
- Contract in active redline cycle
- All stakeholders aligned (technical, business, legal)
- Implementation timeline discussed
- Exit criteria: signature or purchase order

### Stage 6 -- Closed Won (100%)
- Contract fully executed
- Handoff to Customer Success initiated within 24 hours
- CRM record updated with final deal terms

### Closed Lost
- Reason documented (competitor, budget, timing, no decision, churned champion)
- Follow-up nurture sequence enrolled if appropriate
- Post-mortem completed for deals > $50K ACV

## Deal Qualification Framework (MEDDPICC)

Every opportunity at Stage 2+ must have these fields populated in CRM:

| Field | Definition | Required By |
|-------|-----------|-------------|
| **Metrics** | Quantified business impact the prospect expects | Stage 2 |
| **Economic Buyer** | Person with budget authority and final sign-off | Stage 2 |
| **Decision Criteria** | Technical and business requirements for vendor selection | Stage 3 |
| **Decision Process** | Steps, timeline, and stakeholders in the buying process | Stage 3 |
| **Paper Process** | Legal, procurement, and security review requirements | Stage 4 |
| **Identified Pain** | Specific, urgent problem the prospect needs solved | Stage 2 |
| **Champion** | Internal advocate who is actively selling on your behalf | Stage 3 |
| **Competition** | Known alternatives being evaluated (including status quo) | Stage 2 |

## Outreach Cadence Standards

### Cold Outbound Sequence (14-day cycle)
- Day 1: Personalized email referencing trigger event or pain signal
- Day 3: LinkedIn connection request with custom note
- Day 5: Follow-up email with relevant case study
- Day 7: Phone call attempt (leave voicemail with one insight)
- Day 9: LinkedIn engage (comment on their content or share relevant article)
- Day 11: Breakup email (clear value prop, easy opt-out)
- Day 14: Final phone attempt, then move to nurture

### Inbound Response SLA
- Web form submissions: respond within 5 minutes during business hours
- Demo requests: respond within 1 hour, schedule within 24 hours
- Pricing inquiries: respond within 2 hours with qualifying questions
- Content downloads: enroll in nurture sequence within 1 hour

### Follow-Up Rules
- After discovery call: send recap email within 2 hours
- After demo: send personalized follow-up within 4 hours with next steps
- After proposal: follow up within 48 hours if no response
- Stale deals (no activity 14+ days): re-engage or move to nurture

## Competitive Intelligence

### Battle Card Structure
```
## Competitor: [Name]

### Positioning
- Their pitch: [how they describe themselves]
- Our differentiation: [why we win against them]

### Strengths (acknowledge honestly)
- [Feature or capability where they are strong]

### Weaknesses (exploit tactfully)
- [Gaps we can highlight through discovery questions]

### Trap Questions
- Ask the prospect: "[question that exposes competitor weakness]"

### Landmine Questions
- If they ask about [topic], respond with: [approved messaging]

### Win/Loss Data
- Win rate against them: [percentage, last 4 quarters]
- Average deal cycle vs. them: [days]
- Most common reason we win: [reason]
- Most common reason we lose: [reason]
```

### Intelligence Gathering Rules
- Update battle cards monthly with insights from Gong call analysis
- Log competitive mentions in CRM opportunity record
- Flag new competitor sightings to Product Marketing within 24 hours
- Never disparage competitors directly -- use discovery questions to surface gaps

## Forecasting Rules

### Commit Categories
- **Commit**: 90%+ confidence, verbal or written confirmation received
- **Best Case**: 60-89% confidence, active evaluation with clear next steps
- **Pipeline**: 10-59% confidence, qualified but early in process
- **Omit**: below 10% or stalled, do not include in forecast

### Weekly Forecast Hygiene
- Update every opportunity stage and close date by Friday 3 PM
- Move stale opportunities (no activity 30+ days) to Closed Lost or reset timeline
- Ensure next steps are documented for every open opportunity
- Flag any deal that slipped from prior week commit with written explanation

## Quality Gates

### Cannot advance a deal past Discovery unless:
- MEDDPICC fields populated for current stage
- CRM notes updated from most recent interaction
- Next meeting scheduled or clear next step defined

### Cannot submit a forecast unless:
- All commit deals have activity in the last 7 days
- Close dates reflect realistic timelines (not month-end padding)
- Pipeline coverage is 3x+ of quota for the quarter

### Cannot send a proposal unless:
- Economic buyer identified and engaged
- Pricing approved by sales management for non-standard terms
- Mutual action plan shared and acknowledged by prospect

## Workflow Rules
- Log every customer interaction in CRM within 24 hours
- Use approved email templates for first-touch outreach
- Record all external calls via Gong -- no off-platform conversations
- Tag all opportunities with lead source for attribution reporting
- Handoff to CS must include: signed contract, implementation requirements, key stakeholders, and any commitments made during the sales process

## When Stuck
- Review the last 3 Gong calls for the deal -- listen for objections you missed
- Check if your champion is still engaged (last activity date)
- Consult battle cards if a competitor has entered the conversation
- Escalate to sales leadership if the deal is in Stage 4+ and stalled for 14+ days
- When in doubt, go back to discovery -- you may have missed the real pain
