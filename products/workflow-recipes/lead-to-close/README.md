# Lead-to-Close Workflow

A complete sales pipeline automation from lead capture through closed-won handoff. Automates scoring, multi-touch outreach, meeting booking, proposals, negotiation, and customer success transition.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Lead Capture** | Enrich incoming leads from web forms, LinkedIn, referrals, imports |
| **Lead Scoring** | Score by ICP fit, route hot/warm/cold leads appropriately |
| **Outreach Sequence** | Multi-channel sequence: email, LinkedIn, phone over 10 days |
| **Meeting Booking** | Send Calendly link, auto-remind before discovery calls |
| **Proposal Generation** | Draft tailored proposals from call notes and templates |
| **Negotiation Support** | Handle objections, manage discounts, follow-up cadence |
| **Close Tracking** | Contract signing, payment processing, CRM update |
| **Post-Close Handoff** | Create CS ticket, schedule onboarding, send welcome package |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r lead-to-close/ ~/.paperclip/workflows/
   ```

2. Set your environment variables:
   ```bash
   export CALENDLY_DISCOVERY_URL="https://calendly.com/your-link/discovery"
   export DEFAULT_PROPOSAL_TEMPLATE="standard"
   ```

3. Connect MCP servers:
   - HubSpot (CRM, deals, contacts)
   - Calendly (meeting scheduling)
   - SendGrid (outreach emails)
   - Slack (team notifications)
   - DocuSign (contract signing, optional)

4. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Pipeline Flow

```
New Lead --> Capture --> Score --> Outreach Sequence
                                       |
                        [Reply] --> Book Meeting --> Generate Proposal
                                                         |
                                          [Sent] --> Negotiate --> Close
                                                                    |
                                                              Handoff to CS
```

## Customization

- **Scoring weights**: Adjust `lead-scoring.config.signals` to match your ICP
- **Outreach cadence**: Modify `outreach-sequence.config.sequence` timing and channels
- **Discount authority**: Change `negotiation-support.config.discount_authority_percent`
- **Meeting duration**: Update `meeting-booking.config.duration_minutes`
- **Proposal sections**: Edit `proposal-generation.config.sections`

## Best Used With

- Sales MCP Bundle (HubSpot, Calendly, SendGrid)
- Research Analyst skill (for lead enrichment context)
- Content Writer skill (for proposal drafting quality)
