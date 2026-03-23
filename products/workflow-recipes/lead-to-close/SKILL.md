---
name: Lead-to-Close Workflow
description: Workflow recipe: Lead-to-Close Workflow
slug: lead-to-close
---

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


## Workflow Definition

```yaml
# Lead-to-Close Workflow
# Complete sales automation from lead capture through deal close and handoff
# Handles scoring, outreach, meetings, proposals, negotiation, and post-close

name: lead-to-close
version: "1.0"
description: End-to-end sales pipeline automation from lead capture to closed-won handoff

trigger:
  event: new-lead-received
  sources: [webform, linkedin, referral, cold-import, chatbot]

stages:
  # ─── Stage 1: Lead Capture ───
  - id: lead-capture
    name: Capture and enrich lead data
    agent: intake-agent
    action: capture-and-enrich
    input:
      source: "{{ trigger.source }}"
      raw_data: "{{ trigger.payload }}"
    config:
      enrichment_providers: [clearbit, apollo]
      required_fields: [name, email, company]
      dedup_check: true
      crm_sync: hubspot
    output: enriched_lead
    timeout: 2m

  # ─── Stage 2: Lead Scoring ───
  - id: lead-scoring
    name: Score and prioritize lead
    agent: scoring-agent
    action: score-lead
    input:
      lead: "{{ stages.lead-capture.output }}"
    config:
      scoring_model: icp-fit
      signals:
        - company_size_weight: 0.3
        - industry_match_weight: 0.25
        - tech_stack_weight: 0.2
        - engagement_weight: 0.15
        - timing_weight: 0.1
      thresholds:
        hot: 80
        warm: 50
        cold: 0
    rules:
      - if: "score < 30"
        action: add-to-nurture-sequence
      - if: "score >= 30 AND score < 80"
        action: proceed-with-delay
        delay_hours: 24
      - if: "score >= 80"
        action: proceed-immediately
    output: scored_lead
    timeout: 1m

  # ─── Stage 3: Outreach Sequence ───
  - id: outreach-sequence
    name: Execute multi-touch outreach
    agent: outreach-agent
    action: run-sequence
    input:
      lead: "{{ stages.lead-scoring.output }}"
    config:
      sequence:
        - day: 0
          channel: email
          template: intro-personalized
        - day: 2
          channel: linkedin
          action: connect-with-note
        - day: 4
          channel: email
          template: value-add-followup
        - day: 7
          channel: phone
          action: call-with-script
        - day: 10
          channel: email
          template: breakup-email
      stop_on: [replied, meeting-booked, unsubscribed]
      daily_send_limit: 50
    output: outreach_result

  # ─── Stage 4: Meeting Booking ───
  - id: meeting-booking
    name: Book discovery meeting
    agent: scheduler-agent
    action: book-meeting
    trigger_on: lead-replied-positive
    input:
      lead: "{{ stages.outreach-sequence.output }}"
    config:
      calendar_link: "${CALENDLY_DISCOVERY_URL}"
      meeting_type: discovery-call
      duration_minutes: 30
      available_slots: "weekdays 09:00-17:00"
      buffer_minutes: 15
      reminder_hours: [24, 1]
    output: meeting_booking

  # ─── Stage 5: Proposal Generation ───
  - id: proposal-generation
    name: Generate tailored proposal
    agent: proposal-agent
    action: create-proposal
    trigger_on: discovery-call-completed
    input:
      lead: "{{ stages.lead-scoring.output }}"
      meeting_notes: "{{ manual_input.call_notes }}"
    config:
      template: "${DEFAULT_PROPOSAL_TEMPLATE:-standard}"
      sections: [executive-summary, solution-overview, pricing, timeline, case-studies, terms]
      pricing_source: hubspot-quote
      approval_required: true
    output: proposal_draft
    requires_approval: true

  # ─── Stage 6: Negotiation Support ───
  - id: negotiation-support
    name: Support deal negotiation
    agent: negotiation-agent
    action: manage-negotiation
    trigger_on: proposal-sent
    input:
      proposal: "{{ stages.proposal-generation.output }}"
      lead: "{{ stages.lead-scoring.output }}"
    config:
      discount_authority_percent: 15
      approval_needed_above: 15
      objection_playbook: standard-responses
      competitor_intel: true
      follow_up_sequence:
        - delay_days: 3
          action: check-in
        - delay_days: 7
          action: address-concerns
        - delay_days: 14
          action: final-offer
      stop_on: [accepted, declined, counter-offer]
    output: negotiation_result

  # ─── Stage 7: Close Tracking ───
  - id: close-tracking
    name: Track deal to close
    agent: close-agent
    action: manage-close
    trigger_on: verbal-agreement
    input:
      deal: "{{ stages.negotiation-support.output }}"
    tasks:
      - send-contract-for-signature
      - track-signature-status
      - process-initial-payment
      - update-crm-stage-closed-won
      - notify-team-slack
    config:
      signature_tool: docusign
      payment_processor: stripe
      crm: hubspot
    output: closed_deal

  # ─── Stage 8: Post-Close Handoff ───
  - id: post-close-handoff
    name: Hand off to customer success
    agent: handoff-agent
    action: transition-to-cs
    trigger_on: deal-closed-won
    input:
      deal: "{{ stages.close-tracking.output }}"
      lead: "{{ stages.lead-capture.output }}"
    tasks:
      - create-cs-ticket
      - schedule-onboarding-call
      - send-welcome-package
      - update-crm-owner
      - archive-sales-thread
    output: handoff_complete

error_handling:
  max_retries: 2
  on_failure: notify-owner
  notification_channel: slack

```
