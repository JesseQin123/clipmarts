#!/usr/bin/env bash
set -euo pipefail

# Sales MCP Bundle — Setup Script
# Configures HubSpot, Calendly, and Email Outreach MCP servers

echo "=== Sales MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect HubSpot configuration
echo "--- HubSpot Setup ---"
echo "1. Go to https://app.hubspot.com/settings → Integrations → Private Apps"
echo "2. Create a private app with these scopes:"
echo "   - crm.objects.contacts (read/write)"
echo "   - crm.objects.deals (read/write)"
echo "   - crm.objects.companies (read/write)"
echo ""
read -rp "Enter your HubSpot API Key: " HUBSPOT_API_KEY

# Collect Calendly configuration
echo ""
echo "--- Calendly Setup ---"
echo "1. Go to https://calendly.com/integrations/api_webhooks"
echo "2. Generate a personal access token"
echo ""
read -rp "Enter your Calendly Token: " CALENDLY_TOKEN

# Collect SendGrid configuration
echo ""
echo "--- Email Outreach (SendGrid) Setup ---"
echo "1. Go to https://app.sendgrid.com/settings/api_keys"
echo "2. Create an API key with Mail Send permissions"
echo ""
read -rp "Enter your SendGrid API Key: " SENDGRID_API_KEY

# Write .env file
cat > .env << EOF
# HubSpot
HUBSPOT_API_KEY=${HUBSPOT_API_KEY}

# Calendly
CALENDLY_TOKEN=${CALENDLY_TOKEN}

# SendGrid (Email Outreach)
SENDGRID_API_KEY=${SENDGRID_API_KEY}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @modelcontextprotocol/server-hubspot (etc.)"
