---
name: Legal MCP Bundle
description: MCP server bundle: Legal MCP Bundle
slug: legal-mcp-bundle
---

# Legal MCP Bundle

Pre-configured MCP servers for DocuSign, Clio, Westlaw, contract analysis, and compliance tracking. A complete legal operations stack that lets your AI agent manage documents, research case law, analyze contracts, and stay on top of regulatory requirements.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **DocuSign** | Envelope management, signature requests, document status tracking, signed document downloads |
| **Clio** | Matter management, contacts, billing, time entries, document storage, calendar events |
| **Westlaw** | Case law search, statute lookup, regulation monitoring, secondary source research |
| **Contract Analyzer** | Clause extraction, risk flagging, template comparison, key term identification |
| **Compliance Tracker** | Regulatory monitoring, deadline tracking, audit reports, jurisdiction-specific rules |

## Prerequisites

- Node.js 18+ and npx
- DocuSign developer account with API access
- Clio account with API application configured
- Westlaw API access (via Thomson Reuters developer program)
- Contract analysis service API key
- Compliance tracking service API key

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
   export DOCUSIGN_INTEGRATION_KEY="your_integration_key"
   export DOCUSIGN_SECRET_KEY="your_secret_key"
   export DOCUSIGN_ACCOUNT_ID="your_account_id"
   export DOCUSIGN_BASE_URL="https://na4.docusign.net"
   export CLIO_API_TOKEN="your_clio_token"
   export CLIO_REGION="us"
   export WESTLAW_CLIENT_ID="your_client_id"
   export WESTLAW_CLIENT_SECRET="your_client_secret"
   export CONTRACT_ANALYZER_API_KEY="your_key"
   export COMPLIANCE_API_KEY="your_key"
   export COMPLIANCE_JURISDICTION="US"
   ```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DOCUSIGN_INTEGRATION_KEY` | Yes | DocuSign application integration key |
| `DOCUSIGN_SECRET_KEY` | Yes | DocuSign application secret key |
| `DOCUSIGN_ACCOUNT_ID` | Yes | DocuSign account identifier |
| `DOCUSIGN_BASE_URL` | No | DocuSign API base URL (defaults to demo) |
| `CLIO_API_TOKEN` | Yes | Clio personal API token |
| `CLIO_REGION` | No | Clio datacenter region: us, ca, or eu (defaults to us) |
| `WESTLAW_CLIENT_ID` | Yes | Thomson Reuters OAuth client ID |
| `WESTLAW_CLIENT_SECRET` | Yes | Thomson Reuters OAuth client secret |
| `CONTRACT_ANALYZER_API_KEY` | Yes | Contract analysis service API key |
| `CONTRACT_STORAGE_PATH` | No | Local path for contract files (defaults to ./contracts) |
| `COMPLIANCE_API_KEY` | Yes | Compliance tracking service API key |
| `COMPLIANCE_JURISDICTION` | No | Default jurisdiction code (defaults to US) |

## Troubleshooting

### DocuSign returns 401 Unauthorized
- Ensure your Integration Key and Secret Key match the application in your DocuSign admin
- For production, switch `DOCUSIGN_BASE_URL` from `demo.docusign.net` to your production URL (e.g., `na4.docusign.net`)
- Verify the application has the required scopes: `signature`, `impersonation`

### Clio connection timeout
- Check your `CLIO_REGION` matches your account region (visible in your Clio URL)
- Regenerate the API token if it has expired (tokens expire after 90 days of inactivity)

### Westlaw returns no results
- Westlaw API access requires an active subscription with API entitlements
- Verify your Client ID and Secret are from the correct environment (sandbox vs. production)
- Some content sets require additional licensing

### Contract Analyzer parsing errors
- Ensure documents are in PDF, DOCX, or plain text format
- Check that `CONTRACT_STORAGE_PATH` is readable by the server process
- Large contracts (100+ pages) may require increased timeout settings

### Compliance Tracker missing regulations
- Set `COMPLIANCE_JURISDICTION` to match your operating jurisdiction
- Multi-jurisdiction tracking may require additional API tier

## Security Notes

- Store all API keys in environment variables, never in code
- Never commit `.env` to version control
- Use DocuSign demo environment for testing before production
- Restrict Clio API tokens to minimum required scopes
- Rotate all credentials every 90 days
- Ensure contract storage paths have appropriate filesystem permissions


## MCP Configuration

```json
{
  "mcpServers": {
    "docusign": {
      "command": "npx",
      "args": ["-y", "@mcp/server-docusign"],
      "env": {
        "DOCUSIGN_INTEGRATION_KEY": "${DOCUSIGN_INTEGRATION_KEY}",
        "DOCUSIGN_SECRET_KEY": "${DOCUSIGN_SECRET_KEY}",
        "DOCUSIGN_ACCOUNT_ID": "${DOCUSIGN_ACCOUNT_ID}",
        "DOCUSIGN_BASE_URL": "${DOCUSIGN_BASE_URL:-https://demo.docusign.net}"
      },
      "description": "Send envelopes, manage signatures, track document status, and download signed agreements via DocuSign"
    },
    "clio": {
      "command": "npx",
      "args": ["-y", "@mcp/server-clio"],
      "env": {
        "CLIO_API_TOKEN": "${CLIO_API_TOKEN}",
        "CLIO_REGION": "${CLIO_REGION:-us}"
      },
      "description": "Manage matters, contacts, billing, time entries, and documents in Clio practice management"
    },
    "westlaw": {
      "command": "npx",
      "args": ["-y", "@mcp/server-westlaw"],
      "env": {
        "WESTLAW_CLIENT_ID": "${WESTLAW_CLIENT_ID}",
        "WESTLAW_CLIENT_SECRET": "${WESTLAW_CLIENT_SECRET}"
      },
      "description": "Search case law, statutes, regulations, and secondary sources via the Westlaw legal research API"
    },
    "contract-analyzer": {
      "command": "npx",
      "args": ["-y", "@mcp/server-contract-analyzer"],
      "env": {
        "CONTRACT_ANALYZER_API_KEY": "${CONTRACT_ANALYZER_API_KEY}",
        "CONTRACT_STORAGE_PATH": "${CONTRACT_STORAGE_PATH:-./contracts}"
      },
      "description": "Parse contracts, extract key clauses, flag risk terms, compare against standard templates"
    },
    "compliance-tracker": {
      "command": "npx",
      "args": ["-y", "@mcp/server-compliance-tracker"],
      "env": {
        "COMPLIANCE_API_KEY": "${COMPLIANCE_API_KEY}",
        "COMPLIANCE_JURISDICTION": "${COMPLIANCE_JURISDICTION:-US}"
      },
      "description": "Track regulatory requirements, monitor compliance deadlines, and generate audit-ready reports"
    }
  }
}

```
