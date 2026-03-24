---
name: Sales MCP Bundle
description: MCP server bundle: Sales MCP Bundle
slug: sales-mcp-bundle
---

# Sales MCP Bundle

Pre-configured MCP servers for HubSpot, Calendly, and SendGrid. Everything a sales agent needs to manage contacts, book meetings, and run outreach campaigns.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **HubSpot** | Contacts, companies, deals, pipelines, lifecycle management |
| **Calendly** | Meeting scheduling, availability checking, event types |
| **Email Outreach** | Send/schedule emails, track opens/clicks via SendGrid |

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
   export HUBSPOT_API_KEY="pat-your-key"
   export CALENDLY_TOKEN="your-calendly-token"
   export SENDGRID_API_KEY="SG.your-key"
   ```

## Recommended Permissions

### HubSpot (Private App)
- `crm.objects.contacts` — Read & Write
- `crm.objects.deals` — Read & Write
- `crm.objects.companies` — Read & Write

### Calendly
- Default personal access token (read/write on your account)

### SendGrid
- **Mail Send** — Full access
- **Tracking Settings** — Read (for open/click tracking)

## Security Notes

- Use private app tokens instead of legacy API keys for HubSpot
- Never commit `.env` to version control
- Rotate tokens every 90 days
- SendGrid: restrict IP access when possible


## MCP Configuration

```json
{
  "mcpServers": {
    "hubspot": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-hubspot"],
      "env": {
        "HUBSPOT_API_KEY": "${HUBSPOT_API_KEY}"
      },
      "description": "Manage contacts, companies, deals, and pipelines via the HubSpot CRM API"
    },
    "calendly": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-calendly"],
      "env": {
        "CALENDLY_TOKEN": "${CALENDLY_TOKEN}"
      },
      "description": "Schedule meetings, check availability, and manage event types on Calendly"
    },
    "email-outreach": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-email-outreach"],
      "env": {
        "SENDGRID_API_KEY": "${SENDGRID_API_KEY}"
      },
      "description": "Send, schedule, and track outreach emails via SendGrid"
    }
  }
}

```
