---
name: One-Person Agency Workflow
description: Workflow recipe: One-Person Agency Workflow
slug: one-person-agency
---

# One-Person Agency Workflow

A complete automation recipe for solopreneurs and freelancers running a client services business. Automates the entire client lifecycle from lead intake to project wrap-up.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Lead Qualification** | Score incoming leads, auto-decline poor fits, refer non-matches |
| **Discovery Booking** | Send calendar link, follow up if they don't book |
| **Proposal Writing** | Generate proposals from call notes using templates |
| **Proposal Follow-up** | 3-touch follow-up sequence on sent proposals |
| **Project Kickoff** | Create workspace, send welcome email, schedule calls |
| **Weekly Updates** | Compile and send Friday progress emails to clients |
| **Invoicing** | Generate invoices at milestones, auto-remind on overdue |
| **Project Wrap-up** | Deliver summary, request testimonial, archive project |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r one-person-agency/ ~/.paperclip/workflows/
   ```

2. Set your environment variables:
   ```bash
   export CALENDLY_URL="https://calendly.com/your-link"
   export DEFAULT_PRICING_MODEL="project-based"  # or "hourly"
   ```

3. Connect MCP servers:
   - Gmail (for email automation)
   - Google Calendar (for scheduling)
   - Linear (for project management, optional)
   - Stripe (for invoicing, optional)

4. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Client Lifecycle Flow

```
New Lead --> Qualify --> Book Discovery --> Write Proposal
                                              |
                              [Accepted] --> Kickoff --> Weekly Updates
                                              |              |
                              [Declined]   Invoice at    Friday emails
                                           milestones
                                              |
                                          Wrap-up --> Testimonial Request
```

## Customization

- **Minimum budget**: Edit `qualify-lead.rules` budget threshold
- **Follow-up cadence**: Modify `proposal-followup.config.sequence` delays
- **Payment terms**: Change `send-invoice.config.payment_terms_days`
- **Weekly update day**: Adjust the cron schedule in `weekly-update`
- **Pricing model**: Set `DEFAULT_PRICING_MODEL` to `hourly` or `project-based`

## Best Used With

- Productivity MCP Bundle (Slack, Gmail, Calendar)
- Content Writer skill (for proposal writing quality)
- Research Analyst skill (for lead qualification context)


## Workflow Definition

```yaml
# One-Person Agency Workflow
# Complete automation recipe for a solopreneur running a client services business
# Handles lead intake, proposal writing, project execution, invoicing, and follow-up

name: one-person-agency
version: "1.0"
description: End-to-end client engagement automation for solo consultants and freelancers

trigger:
  event: new-lead-received
  sources: [email, contact-form, referral]

stages:
  # ─── Stage 1: Lead Qualification ───
  - id: qualify-lead
    name: Qualify incoming lead
    agent: intake-agent
    action: score-and-qualify
    input:
      source: "{{ trigger.source }}"
      message: "{{ trigger.message }}"
      sender: "{{ trigger.sender }}"
    rules:
      - if: "budget < 1000"
        action: send-template-decline
        template: too-small-polite
      - if: "budget >= 1000 AND fit_score >= 0.6"
        action: proceed
      - if: "fit_score < 0.6"
        action: send-template-referral
        template: not-a-fit-referral
    output: qualified_lead
    timeout: 5m

  # ─── Stage 2: Discovery Call Booking ───
  - id: book-discovery
    name: Book discovery call
    agent: scheduler-agent
    action: send-booking-link
    input:
      lead: "{{ stages.qualify-lead.output }}"
    config:
      calendar_link: "${CALENDLY_URL}"
      available_slots: "weekdays 10:00-16:00"
      buffer_minutes: 15
      follow_up_if_no_book_days: 3
    output: discovery_booking

  # ─── Stage 3: Proposal Generation ───
  - id: generate-proposal
    name: Draft project proposal
    agent: proposal-agent
    action: write-proposal
    trigger_on: discovery-call-completed
    input:
      lead: "{{ stages.qualify-lead.output }}"
      call_notes: "{{ manual_input.call_notes }}"
    config:
      template: standard-proposal
      include_sections: [summary, scope, timeline, pricing, terms]
      pricing_model: "${DEFAULT_PRICING_MODEL:-project-based}"
    output: proposal_draft
    requires_approval: true        # review before sending

  # ─── Stage 4: Proposal Follow-up ───
  - id: proposal-followup
    name: Follow up on sent proposal
    agent: followup-agent
    action: check-and-nudge
    trigger_on: proposal-sent
    config:
      sequence:
        - delay_days: 3
          action: gentle-check-in
        - delay_days: 7
          action: add-urgency
        - delay_days: 14
          action: final-follow-up
      stop_on: [accepted, declined, replied]
    output: followup_result

  # ─── Stage 5: Project Kickoff ───
  - id: project-kickoff
    name: Set up project workspace
    agent: project-agent
    action: create-project
    trigger_on: proposal-accepted
    input:
      proposal: "{{ stages.generate-proposal.output }}"
      client: "{{ stages.qualify-lead.output }}"
    tasks:
      - create-linear-project
      - create-shared-folder
      - send-welcome-email
      - schedule-kickoff-call
      - create-milestone-reminders
    output: project_workspace

  # ─── Stage 6: Project Execution ───
  - id: weekly-update
    name: Send weekly client update
    agent: update-agent
    action: compile-and-send
    trigger:
      cron: "0 17 * * FRI"        # every Friday at 5pm
    input:
      project: "{{ stages.project-kickoff.output }}"
    config:
      include: [completed-tasks, next-week-plan, blockers, hours-logged]
      format: email
    output: weekly_update

  # ─── Stage 7: Invoicing ───
  - id: send-invoice
    name: Generate and send invoice
    agent: invoice-agent
    action: create-invoice
    trigger_on: milestone-completed
    input:
      project: "{{ stages.project-kickoff.output }}"
      milestone: "{{ trigger.milestone }}"
    config:
      payment_terms_days: 14
      payment_methods: [stripe, bank-transfer]
      auto_reminder_days: [7, 14, 21]
    output: invoice

  # ─── Stage 8: Project Wrap-up ───
  - id: project-wrapup
    name: Close project and request testimonial
    agent: wrapup-agent
    action: close-project
    trigger_on: final-invoice-paid
    tasks:
      - send-deliverables-summary
      - request-testimonial
      - schedule-30day-checkin
      - archive-project
      - update-portfolio
    output: closed_project

error_handling:
  max_retries: 2
  on_failure: notify-owner
  notification_channel: email

```
