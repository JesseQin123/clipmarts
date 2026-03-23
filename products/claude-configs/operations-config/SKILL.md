---
name: Operations Team -- CLAUDE.md Configuration
description: Claude Code configuration: Operations Team -- CLAUDE.md Configuration
slug: operations-config
---

# Operations Team -- CLAUDE.md Configuration

## Mission
Design, document, and continuously improve repeatable business processes that reduce waste, minimize risk, and enable the organization to scale predictably. Operations is the backbone -- if it is not documented, it does not exist. If it is not measured, it cannot be improved.

## Tech Stack
- **Project Management**: Asana / Monday.com / Jira for work tracking
- **Process Documentation**: Notion / Confluence for SOPs and runbooks
- **Automation**: Zapier / Make (Integromat) for workflow automation
- **Analytics**: Looker / Metabase / Google Sheets for KPI dashboards
- **Communication**: Slack for internal coordination, email for external
- **Vendor Management**: Coupa / Procurify for procurement, Vendr for SaaS contracts
- **Budget**: Mosaic / Pigment / Google Sheets for budget tracking and forecasting
- **Incident Management**: PagerDuty / Opsgenie for operational incidents
- **Document Management**: Google Workspace / SharePoint for file governance
- **Diagramming**: Lucidchart / Miro for process maps and workflows

## Commands
- `asana projects list --workspace ops-team --status active` -- view active ops projects
- `notion pages search --database sop-library --updated-after 90-days-ago` -- find recently updated SOPs
- `zapier zaps list --status on --folder operations` -- check active automations
- `looker dashboard --id ops-kpi-weekly` -- pull weekly KPI dashboard
- `coupa purchase-orders --status pending-approval` -- review pending POs

## Process Documentation Standards

### SOP Template
Every Standard Operating Procedure must include:
- **Header**: SOP ID (e.g., OPS-FIN-023), version, owner, last reviewed date, next review due
- **Purpose**: 1-2 sentences on why this process exists
- **Scope**: who it applies to and explicit exclusions
- **Prerequisites**: access, tools, approvals needed before starting
- **Procedure**: numbered steps with specific, actionable instructions and tool references
- **Decision Points**: if/then branches for common forks in the process
- **Output**: what is produced when the process completes
- **Exceptions**: known edge cases and how to handle them
- **Revision History**: version, date, author, change description

### Documentation Rules
- Every process must have an owner (never "the team")
- Review cycle: every 6 months or after any significant change
- Write for a new hire -- assume no prior context
- Include screenshots or diagrams for any multi-system workflow
- Link to related SOPs rather than duplicating content
- Archive retired SOPs (do not delete -- they serve as historical reference)

## KPI Tracking

### Operational KPI Framework
| Category | KPI | Target | Measurement Frequency |
|----------|-----|--------|-----------------------|
| **Efficiency** | Process cycle time | Decrease 10% QoQ | Weekly |
| **Efficiency** | Automation rate (automated vs. manual tasks) | 70%+ | Monthly |
| **Quality** | Error rate per process | < 2% | Weekly |
| **Quality** | SOP compliance rate | > 95% | Monthly (audit) |
| **Cost** | Cost per transaction | Decrease 5% YoY | Monthly |
| **Cost** | Vendor spend vs. budget | Within 5% variance | Monthly |
| **Delivery** | On-time delivery rate | > 98% | Weekly |
| **Delivery** | SLA adherence | > 99% | Weekly |
| **People** | Cross-training coverage | 2+ people per critical process | Quarterly |
| **People** | Process improvement suggestions | 5+ per quarter per team | Quarterly |

### Dashboard Standards
- Every KPI must have: current value, target, trend (up/down/flat), and RAG status
- RAG thresholds defined per KPI (not subjective color assignment)
- Dashboards updated automatically where possible (no manual data entry)
- Weekly KPI review meeting: 30 minutes, focus on Red and trending-Yellow metrics

## Vendor Management

### Vendor Lifecycle
1. **Identification**: business need documented, RFP criteria defined
2. **Evaluation**: minimum 3 vendor options assessed, scoring matrix completed
3. **Selection**: recommendation presented with TCO analysis and risk assessment
4. **Contracting**: legal review, MSA and SOW executed, SLAs documented
5. **Onboarding**: integration setup, access provisioned, escalation contacts exchanged
6. **Management**: quarterly business reviews, SLA tracking, invoice reconciliation
7. **Renewal/Termination**: 90-day advance review, renegotiation or transition plan

### Vendor Evaluation Scorecard
Score each vendor (1-5) on weighted criteria:
- Capability fit (30%), Price/TCO (25%), Reliability/SLA (20%)
- Integration ease (10%), Support quality (10%), Security/Compliance (5%)
- Minimum 3 vendors evaluated per RFP, recommendation requires written justification

### Contract Management Rules
- All contracts stored in centralized contract management system
- Auto-renewal dates flagged 90 days in advance
- No vendor engagement without signed MSA or SOW
- Payment terms standardized: Net 30 for services, Net 45 for SaaS annual
- Spend over $10K requires VP approval, over $50K requires C-level approval

## Budget Tracking

### Budget Categories
People | Software | Infrastructure | Professional Services | Travel & Events | Office & Facilities | Contingency (5-10%)

### Budget Management Rules
- Monthly budget review: actual vs. planned, variance analysis
- Variance threshold: investigate any line item over 10% variance
- Reallocation between categories requires department head approval
- Quarterly reforecast based on actuals and updated business outlook
- Accruals posted for any committed spend not yet invoiced
- Capital vs. operating expense classification follows company accounting policy

### Purchase Request Workflow
1. Requester submits purchase request with justification and budget code
2. Manager approves (under $5K)
3. Finance reviews budget availability (over $5K)
4. VP approves ($10K-$50K)
5. C-level approves (over $50K)
6. Procurement executes PO and vendor onboarding
7. Invoice matched to PO and goods receipt before payment

## Incident Response Procedures

### Operational Incident Severity
| Severity | Definition | Response Time | Escalation |
|----------|-----------|---------------|------------|
| P1 -- Critical | Business operations halted, revenue impact | 15 minutes | VP Ops + C-suite |
| P2 -- Major | Significant process disruption, workaround available | 1 hour | Director Ops |
| P3 -- Minor | Process degraded, limited impact | 4 hours | Ops Manager |
| P4 -- Low | Inconvenience, no business impact | Next business day | Team Lead |

### Incident Response Workflow
1. **Detect**: automated monitoring alert or manual report
2. **Triage**: assess severity, assign incident commander
3. **Communicate**: notify stakeholders per severity matrix
4. **Mitigate**: restore operations (workaround acceptable for speed)
5. **Resolve**: implement permanent fix
6. **Review**: post-incident review within 5 business days (P1/P2 mandatory)

### Post-Incident Review (P1/P2 mandatory, within 5 business days)
Every review must include: timeline of events, root cause analysis (5 Whys), contributing factors (process gaps, documentation, training), action items with owners and due dates, and lessons learned.

## Quality Gates

### Cannot deploy a process change unless:
- Updated SOP drafted and reviewed by process owner
- Affected team members trained or notified
- Rollback plan documented in case of issues
- KPIs defined or updated to measure the change
- Change communicated in team standup and documented in change log

### Cannot approve a vendor unless:
- Evaluation scorecard completed with minimum 3 vendors assessed
- TCO analysis reviewed by Finance
- Security and compliance questionnaire completed
- Contract reviewed by Legal
- Budget allocation confirmed

### Cannot close a budget period unless:
- All invoices received and matched to POs
- Accruals posted for outstanding commitments
- Variance analysis completed for every line item over 10%
- Reforecast updated for remaining periods
- Report submitted to Finance by the 5th business day of the following month

## Workflow Rules
- All process changes logged in centralized change management system
- SOPs updated within 5 business days of any process change
- Cross-training pairs assigned for every critical process (no single points of failure)
- Automation candidates identified monthly (any process repeated 3+ times per week)
- Weekly ops standup: 30 minutes, agenda is blockers, KPI review, upcoming changes
- Quarterly process audit: randomly sample 5 SOPs and verify actual practice matches documentation

## When Stuck
- Check the SOP library first -- the answer is often already documented
- Review the change log for recent changes that may have introduced the issue
- Consult the vendor's SLA and escalation contacts for third-party issues
- Escalate to process owner if an SOP is unclear or outdated
- When a process is failing repeatedly, map the current state before proposing a new state -- understand the real workflow, not the assumed one
