---
name: Real Estate MCP Bundle
description: MCP server bundle: Real Estate MCP Bundle
slug: real-estate-mcp-bundle
---

# Real Estate MCP Bundle

Pre-configured MCP servers for RESO MLS, Follow Up Boss, Zillow, DocuSign, and Matterport. A complete real estate technology stack that lets your AI agent search listings, manage leads, pull property data, handle document signing, and access virtual tours.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **RESO MLS** | Property listings, market data, MLS search, listing history, agent rosters |
| **Follow Up Boss** | Lead management, contacts, tasks, deals, communication tracking, pipeline stages |
| **Zillow** | Zestimates, property details, comparable sales, neighborhood data, market trends |
| **DocuSign** | Purchase agreements, offer letters, disclosure forms, signature tracking, document storage |
| **Matterport** | 3D virtual tours, floor plans, room measurements, spatial data, dollhouse views |

## Prerequisites

- Node.js 18+ and npx
- MLS membership with RESO Web API access (contact your local MLS)
- Follow Up Boss account with API access
- Zillow API key (ZWSID)
- DocuSign developer account with API access
- Matterport account with API token (Professional plan or higher)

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
   export RESO_API_URL="https://api.yourmls.com/reso/odata"
   export RESO_ACCESS_TOKEN="your_reso_token"
   export RESO_MLS_ID="your_mls_id"
   export FUB_API_KEY="your_fub_api_key"
   export ZILLOW_API_KEY="X1-your_zwsid"
   export DOCUSIGN_INTEGRATION_KEY="your_integration_key"
   export DOCUSIGN_SECRET_KEY="your_secret_key"
   export DOCUSIGN_ACCOUNT_ID="your_account_id"
   export MATTERPORT_TOKEN_ID="your_token_id"
   export MATTERPORT_TOKEN_SECRET="your_token_secret"
   ```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `RESO_API_URL` | Yes | RESO Web API endpoint URL from your MLS provider |
| `RESO_ACCESS_TOKEN` | Yes | RESO API access token or bearer token |
| `RESO_MLS_ID` | Yes | Your MLS system identifier |
| `FUB_API_KEY` | Yes | Follow Up Boss API key |
| `FUB_SYSTEM` | No | Follow Up Boss system identifier (for multi-system setups) |
| `ZILLOW_API_KEY` | Yes | Zillow Web Services ID (ZWSID) |
| `DOCUSIGN_INTEGRATION_KEY` | Yes | DocuSign application integration key |
| `DOCUSIGN_SECRET_KEY` | Yes | DocuSign application secret key |
| `DOCUSIGN_ACCOUNT_ID` | Yes | DocuSign account identifier |
| `DOCUSIGN_BASE_URL` | No | DocuSign API base URL (defaults to demo) |
| `MATTERPORT_TOKEN_ID` | Yes | Matterport API token ID |
| `MATTERPORT_TOKEN_SECRET` | Yes | Matterport API token secret |

## Troubleshooting

### RESO MLS returns no listings
- RESO API endpoints vary by MLS — confirm the exact URL with your MLS provider
- Your access may be limited to specific listing statuses (active, pending, sold)
- Check that your MLS membership includes data feed access (not all tiers include API)
- Token refresh may be needed — some MLS providers use OAuth2 with short-lived tokens

### Follow Up Boss sync issues
- API keys are account-specific — ensure you are using the key from the correct account
- Lead creation requires at minimum a name or email address
- Rate limits apply: 120 requests per minute per API key

### Zillow data unavailable
- Zillow API coverage varies by region — some areas have limited data
- Zestimates are not available for all properties (requires sufficient comparable data)
- API terms of service require attribution: "Zestimate provided by Zillow"
- The Zillow API has daily request limits depending on your registration tier

### DocuSign envelopes not sending
- For production, switch `DOCUSIGN_BASE_URL` to your production endpoint
- Verify the integration key has the `signature` scope
- Real estate templates must be uploaded to your DocuSign account first

### Matterport tours not loading
- API access requires a Professional plan or higher
- Check that the model ID is correct and the tour is published (not in draft)
- Token permissions must include `model:read` for tour access

## Compliance Notes

**MLS Data Usage**: MLS data is governed by your membership agreement and IDX/RETS display rules. Common requirements include:
- Displaying the listing broker's name alongside listing data
- Including the MLS logo and last-updated timestamp
- Not using MLS data for purposes outside your membership agreement

**Fair Housing**: Ensure AI-generated property descriptions and communications comply with the Fair Housing Act. Avoid language that discriminates based on protected classes.

**State Licensing**: Real estate activities may require a valid license. Ensure AI-assisted communications comply with your state's real estate licensing laws.

## Security Notes

- MLS credentials are highly sensitive — never share access tokens
- Never commit `.env` or credentials files to version control
- Use DocuSign demo environment for testing before production
- Rotate all API keys every 90 days
- Monitor Follow Up Boss audit logs for unauthorized access
- Zillow API key should not be exposed in client-side code


## MCP Configuration

```json
{
  "mcpServers": {
    "reso-mls": {
      "command": "npx",
      "args": ["-y", "@mcp/server-reso-mls"],
      "env": {
        "RESO_API_URL": "${RESO_API_URL}",
        "RESO_ACCESS_TOKEN": "${RESO_ACCESS_TOKEN}",
        "RESO_MLS_ID": "${RESO_MLS_ID}"
      },
      "description": "Search property listings, pull market data, and access MLS feeds via the RESO Web API standard"
    },
    "follow-up-boss": {
      "command": "npx",
      "args": ["-y", "@mcp/server-follow-up-boss"],
      "env": {
        "FUB_API_KEY": "${FUB_API_KEY}",
        "FUB_SYSTEM": "${FUB_SYSTEM:-}"
      },
      "description": "Manage leads, contacts, tasks, deals, and communication history in Follow Up Boss CRM"
    },
    "zillow": {
      "command": "npx",
      "args": ["-y", "@mcp/server-zillow"],
      "env": {
        "ZILLOW_API_KEY": "${ZILLOW_API_KEY}"
      },
      "description": "Retrieve Zestimates, property details, comparable sales, and neighborhood data via the Zillow API"
    },
    "docusign-real-estate": {
      "command": "npx",
      "args": ["-y", "@mcp/server-docusign"],
      "env": {
        "DOCUSIGN_INTEGRATION_KEY": "${DOCUSIGN_INTEGRATION_KEY}",
        "DOCUSIGN_SECRET_KEY": "${DOCUSIGN_SECRET_KEY}",
        "DOCUSIGN_ACCOUNT_ID": "${DOCUSIGN_ACCOUNT_ID}",
        "DOCUSIGN_BASE_URL": "${DOCUSIGN_BASE_URL:-https://demo.docusign.net}"
      },
      "description": "Send purchase agreements, manage signatures, track document status for real estate transactions"
    },
    "matterport": {
      "command": "npx",
      "args": ["-y", "@mcp/server-matterport"],
      "env": {
        "MATTERPORT_TOKEN_ID": "${MATTERPORT_TOKEN_ID}",
        "MATTERPORT_TOKEN_SECRET": "${MATTERPORT_TOKEN_SECRET}"
      },
      "description": "Access 3D virtual tours, floor plans, property measurements, and spatial data via Matterport"
    }
  }
}

```
