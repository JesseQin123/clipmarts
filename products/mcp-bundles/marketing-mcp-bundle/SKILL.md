---
name: Marketing MCP Bundle
description: MCP server bundle: Marketing MCP Bundle
slug: marketing-mcp-bundle
---

# Marketing MCP Bundle

Pre-configured MCP servers for Google Analytics, SEMrush, Buffer, Mailchimp, and Contentful. A complete marketing stack that lets your AI agent analyze traffic, research keywords, schedule social posts, run email campaigns, and manage content.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **Google Analytics** | GA4 traffic data, conversions, user behavior, real-time analytics, audience segments |
| **SEMrush** | Keyword research, competitor analysis, backlink audits, domain overviews, position tracking |
| **Buffer** | Social media scheduling, queue management, engagement metrics, multi-platform publishing |
| **Mailchimp** | Email campaigns, audience management, templates, automation, campaign analytics |
| **Contentful** | Content entries, content models, asset management, publishing workflows, localization |

## Prerequisites

- Node.js 18+ and npx
- Google Cloud service account with Analytics Data API enabled
- SEMrush account with API access (Guru plan or higher)
- Buffer account with API access
- Mailchimp account with API key
- Contentful space with management token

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
   export GA_SERVICE_ACCOUNT_KEY="/path/to/service-account.json"
   export GA_PROPERTY_ID="123456789"
   export SEMRUSH_API_KEY="your_semrush_key"
   export BUFFER_ACCESS_TOKEN="your_buffer_token"
   export MAILCHIMP_API_KEY="your_key-us19"
   export MAILCHIMP_SERVER_PREFIX="us19"
   export CONTENTFUL_SPACE_ID="your_space_id"
   export CONTENTFUL_ACCESS_TOKEN="your_delivery_token"
   export CONTENTFUL_MANAGEMENT_TOKEN="CFPAT-your_token"
   ```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GA_SERVICE_ACCOUNT_KEY` | Yes | Path to Google Cloud service account JSON key |
| `GA_PROPERTY_ID` | Yes | GA4 property ID (numeric) |
| `SEMRUSH_API_KEY` | Yes | SEMrush API key from dashboard |
| `BUFFER_ACCESS_TOKEN` | Yes | Buffer OAuth access token |
| `BUFFER_ORGANIZATION_ID` | No | Buffer organization ID (defaults to personal) |
| `MAILCHIMP_API_KEY` | Yes | Mailchimp API key |
| `MAILCHIMP_SERVER_PREFIX` | Yes | Datacenter prefix from API key (e.g., us19) |
| `CONTENTFUL_SPACE_ID` | Yes | Contentful space identifier |
| `CONTENTFUL_ACCESS_TOKEN` | Yes | Content Delivery API token (read) |
| `CONTENTFUL_MANAGEMENT_TOKEN` | Yes | Content Management API token (read/write) |

## Troubleshooting

### Google Analytics returns empty data
- Verify the service account email has Viewer access on the GA4 property
- Confirm the Analytics Data API is enabled in Google Cloud Console
- Check that `GA_PROPERTY_ID` is the numeric ID, not the measurement ID (G-XXXXX)

### SEMrush rate limit errors
- API limits depend on your plan tier. Guru allows 3,000 requests/day
- Add delays between batch requests or upgrade your plan

### Buffer fails to post
- Ensure your access token has write permissions
- Verify connected social accounts are still authorized in Buffer settings

### Mailchimp authentication fails
- The API key format is `key-dc` (e.g., `abc123-us19`)
- The server prefix must match the datacenter in your API key

### Contentful write operations fail
- The Delivery token is read-only; you need the Management token for writes
- Check that your token has access to the target space and environment

## Security Notes

- Store service account keys outside your project directory
- Never commit `.env` to version control
- Use read-only tokens where write access is not needed
- Rotate API keys every 90 days
- Restrict Contentful management tokens to specific environments when possible


## MCP Configuration

```json
{
  "mcpServers": {
    "google-analytics": {
      "command": "npx",
      "args": ["-y", "@mcp/server-google-analytics"],
      "env": {
        "GA_SERVICE_ACCOUNT_KEY": "${GA_SERVICE_ACCOUNT_KEY}",
        "GA_PROPERTY_ID": "${GA_PROPERTY_ID}"
      },
      "description": "Query traffic, conversions, user behavior, and real-time data from Google Analytics 4"
    },
    "semrush": {
      "command": "npx",
      "args": ["-y", "@mcp/server-semrush"],
      "env": {
        "SEMRUSH_API_KEY": "${SEMRUSH_API_KEY}"
      },
      "description": "Run keyword research, competitor analysis, backlink audits, and domain overviews via SEMrush"
    },
    "buffer": {
      "command": "npx",
      "args": ["-y", "@mcp/server-buffer"],
      "env": {
        "BUFFER_ACCESS_TOKEN": "${BUFFER_ACCESS_TOKEN}",
        "BUFFER_ORGANIZATION_ID": "${BUFFER_ORGANIZATION_ID:-}"
      },
      "description": "Schedule posts, read engagement metrics, and manage social media queues across platforms"
    },
    "mailchimp": {
      "command": "npx",
      "args": ["-y", "@mcp/server-mailchimp"],
      "env": {
        "MAILCHIMP_API_KEY": "${MAILCHIMP_API_KEY}",
        "MAILCHIMP_SERVER_PREFIX": "${MAILCHIMP_SERVER_PREFIX}"
      },
      "description": "Manage email campaigns, audiences, templates, and view campaign performance analytics"
    },
    "contentful": {
      "command": "npx",
      "args": ["-y", "@mcp/server-contentful"],
      "env": {
        "CONTENTFUL_SPACE_ID": "${CONTENTFUL_SPACE_ID}",
        "CONTENTFUL_ACCESS_TOKEN": "${CONTENTFUL_ACCESS_TOKEN}",
        "CONTENTFUL_MANAGEMENT_TOKEN": "${CONTENTFUL_MANAGEMENT_TOKEN}"
      },
      "description": "Read and write content entries, manage content models, and publish assets in Contentful CMS"
    }
  }
}

```
