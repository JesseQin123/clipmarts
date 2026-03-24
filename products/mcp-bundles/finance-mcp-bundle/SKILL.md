---
name: Finance MCP Bundle
description: MCP server bundle: Finance MCP Bundle
slug: finance-mcp-bundle
---

# Finance MCP Bundle

Pre-configured MCP servers for QuickBooks, Plaid, and Google Sheets. Everything a finance agent needs to manage invoices, track transactions, and build financial models.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **QuickBooks** | Invoice creation, expense tracking, P&L reports, account management |
| **Plaid** | Bank account connections, transaction pulls, balance checks |
| **Google Sheets** | Read/write spreadsheet data for financial models and forecasts |

## Quick Setup

```bash
chmod +x setup.sh
./setup.sh
```

The script collects your API credentials interactively and writes a `.env` file.

## Manual Setup

1. Copy `mcp-config.json` to your config directory:
   ```bash
   cp mcp-config.json ~/.claude/mcp-servers.json
   ```

2. Set environment variables:
   ```bash
   export QUICKBOOKS_CLIENT_ID="your-client-id"
   export QUICKBOOKS_CLIENT_SECRET="your-client-secret"
   export PLAID_CLIENT_ID="your-plaid-client-id"
   export PLAID_SECRET="your-plaid-secret"
   export GOOGLE_SHEETS_CREDENTIALS_PATH="/path/to/credentials.json"
   ```

## Recommended Permissions

### QuickBooks (OAuth 2.0)
- `com.intuit.quickbooks.accounting` — Full accounting access

### Plaid
- Use **Sandbox** environment for testing
- **Development** for up to 100 live connections
- Products: `transactions`, `auth`, `balance`

### Google Sheets
- Service account with Editor access to target spreadsheets
- Share spreadsheets with the service account email address

## Security Notes

- Store QuickBooks OAuth tokens securely; they expire and need refresh
- Never commit `.env` or credentials JSON to version control
- Plaid: start in Sandbox, upgrade to Development/Production as needed
- Rotate secrets every 90 days


## MCP Configuration

```json
{
  "mcpServers": {
    "quickbooks": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-quickbooks"],
      "env": {
        "QUICKBOOKS_CLIENT_ID": "${QUICKBOOKS_CLIENT_ID}",
        "QUICKBOOKS_CLIENT_SECRET": "${QUICKBOOKS_CLIENT_SECRET}"
      },
      "description": "Create invoices, track expenses, pull reports, and manage accounts in QuickBooks Online"
    },
    "plaid": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-plaid"],
      "env": {
        "PLAID_CLIENT_ID": "${PLAID_CLIENT_ID}",
        "PLAID_SECRET": "${PLAID_SECRET}"
      },
      "description": "Connect bank accounts, pull transaction data, and check balances via Plaid"
    },
    "google-sheets": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-google-sheets"],
      "env": {
        "GOOGLE_SHEETS_CREDENTIALS_PATH": "${GOOGLE_SHEETS_CREDENTIALS_PATH}"
      },
      "description": "Read and write spreadsheet data for financial models and reporting"
    }
  }
}

```
