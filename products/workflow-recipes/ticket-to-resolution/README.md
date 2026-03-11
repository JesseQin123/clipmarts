# Ticket-to-Resolution Workflow

A complete customer support automation from ticket creation through resolution and satisfaction survey. Handles categorization, priority assignment, skill-based routing, AI-drafted responses, escalation, and CSAT collection.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Ticket Creation** | Normalize intake from email, chat, phone, social; send acknowledgment |
| **Auto-Categorization** | Classify by topic (billing, bug, how-to, etc.) with confidence scoring |
| **Priority Assignment** | Score by customer tier, severity, sentiment, business impact |
| **Agent Routing** | Skill-based assignment with load balancing and fallback queue |
| **Response Drafting** | AI draft from knowledge base and past tickets, human approval |
| **Customer Reply** | Send via original channel, track opens, auto follow-up |
| **Escalation Check** | Escalate on negative sentiment, SLA breach, or customer request |
| **Resolution** | Confirm with customer, tag resolution type, update knowledge base |
| **Satisfaction Survey** | CSAT survey 2 hours after close, follow up on low scores |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r ticket-to-resolution/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - Zendesk or Intercom (ticketing system)
   - Slack (internal routing and escalation)
   - Gmail (email channel)
   - Knowledge base (help center docs)

3. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Support Flow

```
Ticket Created --> Categorize --> Assign Priority --> Route to Agent
                                                          |
                                                   Draft Response
                                                          |
                                           [Approved] --> Reply to Customer
                                                          |
                                      [Resolved] --> Close Ticket --> CSAT Survey
                                      [Not resolved] --> Escalation Check --> Re-route
```

## Customization

- **SLA by tier**: Adjust `ticket-creation.config.sla_by_tier` for your plans
- **Categories**: Modify `auto-categorization.config.categories` for your product
- **Routing rules**: Edit `agent-routing.config.skill_matching` for your teams
- **Escalation triggers**: Update `escalation-check.config.escalation_triggers`
- **Survey delay**: Change `satisfaction-survey.config.delay_hours`

## Best Used With

- Productivity MCP Bundle (Slack, Gmail, Calendar)
- Customer Support skill (for response quality)
- Analytics MCP Bundle (for CSAT trend analysis)
