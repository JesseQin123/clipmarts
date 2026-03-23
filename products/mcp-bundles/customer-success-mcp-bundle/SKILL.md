---
name: Customer Success MCP Bundle
description: MCP server bundle: Customer Success MCP Bundle
slug: customer-success-mcp-bundle
---

# Customer Success MCP Bundle

Pre-configured MCP servers for HubSpot, Zendesk, Mixpanel, Delighted, and Calendly. A complete customer success stack that lets your AI agent manage CRM data, handle support tickets, analyze user behavior, track NPS scores, and schedule meetings.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **HubSpot** | Contacts, companies, deals, tickets, engagement tracking, pipeline management |
| **Zendesk** | Support tickets, user management, organizations, satisfaction ratings, macros |
| **Mixpanel** | Event queries, funnel analysis, retention cohorts, user profiles, behavioral analytics |
| **Delighted** | NPS surveys, response collection, score tracking, trend analysis, survey campaigns |
| **Calendly** | Scheduled events, event types, invitee data, availability management |

## Prerequisites

- Node.js 18+ and npx
- HubSpot account with private app access
- Zendesk account with API token access enabled
- Mixpanel project with API secret
- Delighted account with API access
- Calendly account (Professional plan or higher for API access)

## Quick Setup

```bash
chmod +x setup.sh
./setup.sh
```

The script collects your API tokens interactively and writes a `.env` file.

## Manual Setup

1. Copy `mcp-config.json` to your config directory:
   ```bash
   cp mcp-config.json ~/.claude/mcp-servers.json
   ```

2. Set environment variables:
   ```bash
   export HUBSPOT_ACCESS_TOKEN="pat-na1-your_token"
   export HUBSPOT_PORTAL_ID="12345678"
   export ZENDESK_SUBDOMAIN="mycompany"
   export ZENDESK_EMAIL="admin@mycompany.com"
   export ZENDESK_API_TOKEN="your_zendesk_token"
   export MIXPANEL_PROJECT_TOKEN="your_project_token"
   export MIXPANEL_API_SECRET="your_api_secret"
   export DELIGHTED_API_KEY="your_delighted_key"
   export CALENDLY_ACCESS_TOKEN="your_calendly_token"
   ```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `HUBSPOT_ACCESS_TOKEN` | Yes | HubSpot private app access token |
| `HUBSPOT_PORTAL_ID` | Yes | HubSpot portal/account ID (numeric) |
| `ZENDESK_SUBDOMAIN` | Yes | Your Zendesk subdomain (the part before .zendesk.com) |
| `ZENDESK_EMAIL` | Yes | Zendesk admin email for API authentication |
| `ZENDESK_API_TOKEN` | Yes | Zendesk API token (not OAuth) |
| `MIXPANEL_PROJECT_TOKEN` | Yes | Mixpanel project token for data ingestion |
| `MIXPANEL_API_SECRET` | Yes | Mixpanel API secret for data export |
| `DELIGHTED_API_KEY` | Yes | Delighted API key |
| `CALENDLY_ACCESS_TOKEN` | Yes | Calendly personal access token |
| `CALENDLY_ORGANIZATION_URI` | No | Calendly organization URI (for team-level access) |

## Troubleshooting

### HubSpot returns 403 Forbidden
- Check that your private app has the required scopes: `crm.objects.contacts.read`, `crm.objects.deals.read`, `tickets`
- Verify the portal ID matches the account where the private app was created
- Private app tokens start with `pat-na1-` (or your region prefix)

### Zendesk authentication fails
- API token auth format is `{email}/token:{api_token}` — the server handles this automatically
- Ensure "Token Access" is enabled in Zendesk Admin > APIs > Zendesk API
- Check that your subdomain is correct (just the subdomain, not the full URL)

### Mixpanel returns empty data
- Verify your project token matches the project you want to query
- The API Secret is required for data export; the Project Token alone only supports ingestion
- Check your project's data residency (US vs EU) — the server auto-detects this

### Delighted surveys not sending
- Ensure your account is on a paid plan (free tier has survey limits)
- Check the API key has send permissions, not just read-only
- Verify recipient email addresses are valid and not on the suppression list

### Calendly shows no events
- Personal access tokens are scoped to the token creator's account
- For organization-wide access, set `CALENDLY_ORGANIZATION_URI`
- Calendly API access requires a Professional plan or higher

## Security Notes

- Use HubSpot private apps instead of API keys (API keys are deprecated)
- Never commit `.env` to version control
- Scope Zendesk tokens to minimum required permissions
- Rotate all API tokens every 90 days
- Use read-only access where write operations are not needed


## MCP Configuration

```json
{
  "mcpServers": {
    "hubspot": {
      "command": "npx",
      "args": ["-y", "@mcp/server-hubspot"],
      "env": {
        "HUBSPOT_ACCESS_TOKEN": "${HUBSPOT_ACCESS_TOKEN}",
        "HUBSPOT_PORTAL_ID": "${HUBSPOT_PORTAL_ID}"
      },
      "description": "Manage contacts, companies, deals, tickets, and engagement data in HubSpot CRM"
    },
    "zendesk": {
      "command": "npx",
      "args": ["-y", "@mcp/server-zendesk"],
      "env": {
        "ZENDESK_SUBDOMAIN": "${ZENDESK_SUBDOMAIN}",
        "ZENDESK_EMAIL": "${ZENDESK_EMAIL}",
        "ZENDESK_API_TOKEN": "${ZENDESK_API_TOKEN}"
      },
      "description": "Read and manage support tickets, users, organizations, and satisfaction ratings in Zendesk"
    },
    "mixpanel": {
      "command": "npx",
      "args": ["-y", "@mcp/server-mixpanel"],
      "env": {
        "MIXPANEL_PROJECT_TOKEN": "${MIXPANEL_PROJECT_TOKEN}",
        "MIXPANEL_API_SECRET": "${MIXPANEL_API_SECRET}"
      },
      "description": "Query user events, funnels, retention cohorts, and behavioral analytics from Mixpanel"
    },
    "delighted": {
      "command": "npx",
      "args": ["-y", "@mcp/server-delighted"],
      "env": {
        "DELIGHTED_API_KEY": "${DELIGHTED_API_KEY}"
      },
      "description": "Send NPS surveys, read responses, track scores over time, and manage survey campaigns"
    },
    "calendly": {
      "command": "npx",
      "args": ["-y", "@mcp/server-calendly"],
      "env": {
        "CALENDLY_ACCESS_TOKEN": "${CALENDLY_ACCESS_TOKEN}",
        "CALENDLY_ORGANIZATION_URI": "${CALENDLY_ORGANIZATION_URI:-}"
      },
      "description": "List scheduled events, manage event types, read invitee data, and handle scheduling workflows"
    }
  }
}

```
