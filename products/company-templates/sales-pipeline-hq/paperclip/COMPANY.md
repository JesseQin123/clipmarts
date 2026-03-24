---
schema: agentcompanies/v1
kind: company
slug: sales-pipeline-hq
name: Sales Pipeline Hq
description: Multi-agent sales operation with lead scoring, outreach, follow-ups, meetings, deals, analytics, and CRM sync
agents: [lead-scorer, outreach-writer, follow-up-manager, meeting-booker, deal-tracker, pipeline-reporter, crm-syncer, sales-manager]
---

# Sales Pipeline HQ Template

A complete 8-agent sales operation for Paperclip. From lead scoring through outreach, meetings, and deal closure, this template automates the entire B2B sales pipeline with CRM synchronization.

## What's Included

```
company.yaml                    # Main org config with all 8 agents
agents/
  lead-scorer.md                # Score and qualify inbound leads
  outreach-writer.md            # Personalized cold/warm email drafting
  follow-up-manager.md          # Automated follow-up sequences
  meeting-booker.md             # Calendar coordination and meeting prep
  deal-tracker.md               # Pipeline stage and forecast management
  pipeline-reporter.md          # Weekly analytics and performance reports
  crm-syncer.md                 # Bidirectional CRM synchronization
  sales-manager.md              # Deal approval and strategic oversight
workflows/
  lead-to-close.yaml            # Full sales cycle from lead to deal
  weekly-pipeline-review.yaml   # Friday pipeline analytics and review
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r sales-pipeline-hq/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. Configure your CRM connection in `company.yaml` under the `crm-syncer` agent (supports Salesforce, HubSpot, Pipedrive).

4. Start scoring leads:
   ```bash
   paperclip run lead-scorer score-lead --input lead.json
   ```

## Agent Pipeline

```
lead-scorer --> outreach-writer --> follow-up-manager --> meeting-booker
                                                              |
                                                         deal-tracker
                                                           /    \
                                               crm-syncer    pipeline-reporter
                                                              |
                                                         sales-manager
```

## Customization

- **Scoring model**: Adjust weights in `lead-scorer` config section
- **Follow-up cadence**: Modify `follow-up-manager` cadence_days array
- **Deal approval threshold**: Change `sales-manager` approval_threshold
- **CRM provider**: Update `crm-syncer` crm setting (salesforce, hubspot, pipedrive)

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- CRM API credentials for bidirectional sync
- Calendar API access for meeting booking (optional)
