---
schema: agentcompanies/v1
kind: company
slug: customer-success-hub
name: Customer Success Hub
description: Proactive customer success with health scoring, churn prediction, outreach, ticket analysis, renewals, and feedback collection
agents: [health-scorer, churn-predictor, outreach-planner, ticket-analyzer, renewal-tracker, feedback-collector, cs-manager]
---

# Customer Success Hub Template

A complete 7-agent customer success operation for Paperclip. Proactive retention with health scoring, churn prediction, targeted outreach, ticket analysis, renewal management, and feedback collection.

## What's Included

```
company.yaml                    # Main org config with all 7 agents
agents/
  health-scorer.md              # Customer health score calculation
  churn-predictor.md            # Churn risk prediction and classification
  outreach-planner.md           # Proactive outreach campaign design
  ticket-analyzer.md            # Support ticket trend and sentiment analysis
  renewal-tracker.md            # Contract renewal pipeline management
  feedback-collector.md         # Multi-channel feedback collection
  cs-manager.md                 # Portfolio oversight and escalation handling
workflows/
  churn-prevention.yaml         # Proactive intervention for at-risk accounts
  renewal-cycle.yaml            # Monthly renewal pipeline management
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r customer-success-hub/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. Connect product analytics and support ticket data sources.

4. Run the first health score refresh:
   ```bash
   paperclip run health-scorer refresh-health-scores
   ```

## Agent Pipeline

```
health-scorer --> churn-predictor --> outreach-planner --> cs-manager
                                          ^
ticket-analyzer --------------------------+
                                          |
feedback-collector -----------------------+
                                          |
renewal-tracker --------------------------+
```

## Customization

- **Health scoring weights**: Adjust `health-scorer` dimension weights
- **Churn risk thresholds**: Modify `churn-predictor` risk_levels
- **Outreach playbooks**: Update `outreach-planner` intervention playbooks
- **Renewal warning cadence**: Change `renewal-tracker` warning_days
- **Feedback channels**: Add channels in `feedback-collector` config

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- Product analytics integration for usage data
- Support system integration for ticket analysis (optional)
