#!/usr/bin/env bash
set -euo pipefail

# Customer Success MCP Bundle — Setup Script
# Configures HubSpot, Zendesk, Mixpanel, Delighted, and Calendly MCP servers

echo "=== Customer Success MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect HubSpot configuration
echo "--- HubSpot Setup ---"
echo "1. Go to https://app.hubspot.com/private-apps/"
echo "2. Create a private app with CRM scopes (contacts, companies, deals, tickets)"
echo "3. Copy the access token and your portal ID"
echo ""
read -rp "Enter your HubSpot Access Token: " HUBSPOT_ACCESS_TOKEN
read -rp "Enter your HubSpot Portal ID: " HUBSPOT_PORTAL_ID

# Collect Zendesk configuration
echo ""
echo "--- Zendesk Setup ---"
echo "1. Go to https://your-subdomain.zendesk.com/admin/apps-integrations/apis/zendesk-api/settings"
echo "2. Enable Token Access and create an API token"
echo ""
read -rp "Enter your Zendesk subdomain (e.g., mycompany): " ZENDESK_SUBDOMAIN
read -rp "Enter your Zendesk admin email: " ZENDESK_EMAIL
read -rp "Enter your Zendesk API Token: " ZENDESK_API_TOKEN

# Collect Mixpanel configuration
echo ""
echo "--- Mixpanel Setup ---"
echo "1. Go to https://mixpanel.com/settings/project"
echo "2. Copy your Project Token and API Secret"
echo ""
read -rp "Enter your Mixpanel Project Token: " MIXPANEL_PROJECT_TOKEN
read -rp "Enter your Mixpanel API Secret: " MIXPANEL_API_SECRET

# Collect Delighted (NPS) configuration
echo ""
echo "--- Delighted (NPS) Setup ---"
echo "1. Go to https://app.delighted.com/dashboard/api"
echo "2. Copy your API key"
echo ""
read -rp "Enter your Delighted API Key: " DELIGHTED_API_KEY

# Collect Calendly configuration
echo ""
echo "--- Calendly Setup ---"
echo "1. Go to https://calendly.com/integrations/api_webhooks"
echo "2. Generate a Personal Access Token"
echo ""
read -rp "Enter your Calendly Access Token: " CALENDLY_ACCESS_TOKEN
read -rp "Enter your Calendly Organization URI (optional, press Enter to skip): " CALENDLY_ORGANIZATION_URI

# Write .env file
cat > .env << EOF
# HubSpot
HUBSPOT_ACCESS_TOKEN=${HUBSPOT_ACCESS_TOKEN}
HUBSPOT_PORTAL_ID=${HUBSPOT_PORTAL_ID}

# Zendesk
ZENDESK_SUBDOMAIN=${ZENDESK_SUBDOMAIN}
ZENDESK_EMAIL=${ZENDESK_EMAIL}
ZENDESK_API_TOKEN=${ZENDESK_API_TOKEN}

# Mixpanel
MIXPANEL_PROJECT_TOKEN=${MIXPANEL_PROJECT_TOKEN}
MIXPANEL_API_SECRET=${MIXPANEL_API_SECRET}

# Delighted (NPS)
DELIGHTED_API_KEY=${DELIGHTED_API_KEY}

# Calendly
CALENDLY_ACCESS_TOKEN=${CALENDLY_ACCESS_TOKEN}
CALENDLY_ORGANIZATION_URI=${CALENDLY_ORGANIZATION_URI}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @mcp/server-hubspot (etc.)"
