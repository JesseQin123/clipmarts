#!/usr/bin/env bash
set -euo pipefail

# Finance MCP Bundle — Setup Script
# Configures QuickBooks, Plaid, and Google Sheets MCP servers

echo "=== Finance MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect QuickBooks configuration
echo "--- QuickBooks Setup ---"
echo "1. Go to https://developer.intuit.com/app/developer/dashboard"
echo "2. Create an app and get OAuth 2.0 credentials"
echo "3. Required scopes: com.intuit.quickbooks.accounting"
echo ""
read -rp "Enter your QuickBooks Client ID: " QUICKBOOKS_CLIENT_ID
read -rp "Enter your QuickBooks Client Secret: " QUICKBOOKS_CLIENT_SECRET

# Collect Plaid configuration
echo ""
echo "--- Plaid Setup ---"
echo "1. Go to https://dashboard.plaid.com/team/keys"
echo "2. Copy your client_id and secret (use Sandbox for testing)"
echo ""
read -rp "Enter your Plaid Client ID: " PLAID_CLIENT_ID
read -rp "Enter your Plaid Secret: " PLAID_SECRET

# Collect Google Sheets configuration
echo ""
echo "--- Google Sheets Setup ---"
echo "1. Go to https://console.cloud.google.com/apis/credentials"
echo "2. Create a Service Account and download the JSON key"
echo "3. Share your spreadsheets with the service account email"
echo ""
read -rp "Enter the path to your Google Sheets credentials JSON: " GOOGLE_SHEETS_CREDENTIALS_PATH

# Write .env file
cat > .env << EOF
# QuickBooks
QUICKBOOKS_CLIENT_ID=${QUICKBOOKS_CLIENT_ID}
QUICKBOOKS_CLIENT_SECRET=${QUICKBOOKS_CLIENT_SECRET}

# Plaid
PLAID_CLIENT_ID=${PLAID_CLIENT_ID}
PLAID_SECRET=${PLAID_SECRET}

# Google Sheets
GOOGLE_SHEETS_CREDENTIALS_PATH=${GOOGLE_SHEETS_CREDENTIALS_PATH}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @modelcontextprotocol/server-quickbooks (etc.)"
