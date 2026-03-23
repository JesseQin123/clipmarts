---
name: Ticket-to-Resolution Workflow
description: Workflow recipe: Ticket-to-Resolution Workflow
slug: ticket-to-resolution
---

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


## Workflow Definition

```yaml
# Ticket-to-Resolution Workflow
# Complete customer support automation from ticket creation through resolution and satisfaction
# Handles categorization, routing, response drafting, escalation, and CSAT collection

name: ticket-to-resolution
version: "1.0"
description: End-to-end customer support automation from ticket creation to resolution and satisfaction survey

trigger:
  event: support-ticket-created
  sources: [email, chat, phone, social-media, help-center]

stages:
  # ─── Stage 1: Ticket Creation ───
  - id: ticket-creation
    name: Create and normalize ticket
    agent: intake-agent
    action: create-ticket
    input:
      source: "{{ trigger.source }}"
      customer: "{{ trigger.customer }}"
      subject: "{{ trigger.subject }}"
      message: "{{ trigger.message }}"
    config:
      normalize_format: true
      extract_metadata: [customer-tier, product, platform]
      send_acknowledgment: true
      acknowledgment_template: ticket-received
      sla_by_tier:
        enterprise: 1h
        business: 4h
        starter: 24h
    output: created_ticket
    timeout: 1m

  # ─── Stage 2: Auto-Categorization ───
  - id: auto-categorization
    name: Categorize ticket by topic
    agent: classification-agent
    action: categorize-ticket
    input:
      ticket: "{{ stages.ticket-creation.output }}"
    config:
      categories:
        - billing
        - bug-report
        - feature-request
        - how-to
        - account-access
        - integration
        - performance
      confidence_threshold: 0.85
      multi_label: true
    rules:
      - if: "category == 'bug-report'"
        action: link-to-engineering
      - if: "category == 'feature-request'"
        action: log-to-product-board
    output: categorized_ticket

  # ─── Stage 3: Priority Assignment ───
  - id: priority-assignment
    name: Assign priority level
    agent: priority-agent
    action: assign-priority
    input:
      ticket: "{{ stages.auto-categorization.output }}"
    config:
      factors:
        - customer_tier_weight: 0.3
        - issue_severity_weight: 0.3
        - sentiment_weight: 0.2
        - business_impact_weight: 0.2
      levels: [urgent, high, normal, low]
      auto_escalate_urgent: true
    output: prioritized_ticket

  # ─── Stage 4: Agent Routing ───
  - id: agent-routing
    name: Route to best available agent
    agent: routing-agent
    action: assign-agent
    input:
      ticket: "{{ stages.priority-assignment.output }}"
    config:
      routing_strategy: skill-based
      skill_matching:
        billing: billing-team
        bug-report: technical-support
        integration: integrations-team
        account-access: security-team
      load_balancing: round-robin
      max_open_per_agent: 15
      fallback: general-queue
    output: routed_ticket

  # ─── Stage 5: Response Drafting ───
  - id: response-drafting
    name: Draft initial response
    agent: response-agent
    action: draft-response
    input:
      ticket: "{{ stages.agent-routing.output }}"
    config:
      knowledge_base: help-center-docs
      previous_tickets: true
      tone: professional-friendly
      include_relevant_articles: true
      max_articles: 3
    output: draft_response
    requires_approval: true

  # ─── Stage 6: Customer Reply ───
  - id: customer-reply
    name: Send response to customer
    agent: communication-agent
    action: send-reply
    trigger_on: response-approved
    input:
      response: "{{ stages.response-drafting.output }}"
      ticket: "{{ stages.agent-routing.output }}"
    config:
      channel: "{{ stages.ticket-creation.output.source }}"
      track_open: true
      follow_up_if_no_reply_hours: 48
    output: reply_sent

  # ─── Stage 7: Escalation Check ───
  - id: escalation-check
    name: Check if escalation needed
    agent: escalation-agent
    action: evaluate-escalation
    input:
      ticket: "{{ stages.agent-routing.output }}"
      reply: "{{ stages.customer-reply.output }}"
    config:
      escalation_triggers:
        - customer_replied_negative_sentiment
        - sla_breach_imminent
        - third_reply_without_resolution
        - customer_requested_manager
      escalation_path:
        level_1: senior-agent
        level_2: team-lead
        level_3: support-manager
    rules:
      - if: "escalation_needed"
        action: escalate
      - if: "resolved"
        action: proceed-to-resolution
    output: escalation_result

  # ─── Stage 8: Resolution ───
  - id: resolution
    name: Mark ticket resolved
    agent: resolution-agent
    action: close-ticket
    trigger_on: issue-resolved
    input:
      ticket: "{{ stages.agent-routing.output }}"
      conversation: "{{ stages.customer-reply.output }}"
    tasks:
      - confirm-resolution-with-customer
      - update-ticket-status
      - tag-resolution-type
      - update-knowledge-base
      - log-time-to-resolution
    output: resolved_ticket

  # ─── Stage 9: Satisfaction Survey ───
  - id: satisfaction-survey
    name: Send CSAT survey
    agent: survey-agent
    action: send-survey
    trigger_on: ticket-closed
    input:
      ticket: "{{ stages.resolution.output }}"
      customer: "{{ stages.ticket-creation.output.customer }}"
    config:
      survey_type: csat
      delay_hours: 2
      scale: 1-5
      include_comment_field: true
      follow_up_on_low_score: true
      low_score_threshold: 3
    output: survey_result

error_handling:
  max_retries: 2
  on_failure: notify-owner
  notification_channel: slack

```
