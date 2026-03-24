---
schema: agentcompanies/v1
kind: company
slug: real-estate-lead-engine
name: Real Estate Lead Engine
description: Automated lead generation and nurture system for real estate agents
agents: [listing-scraper, lead-qualifier, outreach-writer, follow-up-agent, showing-scheduler, crm-syncer, market-reporter]
---

# Real Estate Lead Engine Template

A 7-agent lead generation and nurture system for Paperclip. Scrapes listings, qualifies leads, sends personalized outreach, follows up, and books showings.

## Agents

| Agent | Role | Schedule |
|-------|------|----------|
| **listing-scraper** | Pull new listings from MLS/Zillow | 3x daily (7am, 12pm, 6pm) |
| **lead-qualifier** | Score leads by budget, location, timeline | On new listing match |
| **outreach-writer** | Personalized listing emails | On lead qualified |
| **follow-up-agent** | Re-engage cold leads | Daily 10am |
| **showing-scheduler** | Book showings into Google Calendar | On showing requested |
| **crm-syncer** | Sync leads to HubSpot/Salesforce | On any lead event |
| **market-reporter** | Weekly market reports | Monday 8am |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r real-estate-leads/ ~/.paperclip/companies/
   ```

2. Load the company:
   ```bash
   paperclip company load company.yaml
   ```

3. Configure your market in `company.yaml`:
   - Set `listing-scraper.config.match_criteria.zip_codes` to your target areas
   - Adjust price ranges and property types

4. Connect MCP servers for Gmail and Google Calendar.

5. (Optional) Connect HubSpot or Salesforce MCP server for CRM sync.

## Pipeline

```
listing-scraper --> lead-qualifier --> outreach-writer --> showing-scheduler
                                            |                    |
                                      follow-up-agent      crm-syncer
                                                     market-reporter (weekly)
```

## Customization

- **Target market**: Edit listing-scraper match criteria (zip codes, price, beds)
- **Email volume**: Adjust `outreach-writer.config.max_emails_per_day`
- **Follow-up cadence**: Modify `follow-up-agent.config.follow_up_sequence`
- **CRM**: Change `crm-syncer.config.crm` to `salesforce` if needed
