#!/usr/bin/env bash
set -euo pipefail

# Real Estate MCP Bundle — Setup Script
# Configures RESO MLS, Follow Up Boss, Zillow, DocuSign, and Matterport MCP servers

echo "=== Real Estate MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect RESO MLS configuration
echo "--- RESO MLS Setup ---"
echo "1. Contact your MLS provider for RESO Web API access"
echo "2. Obtain your API endpoint URL and access token"
echo "3. Note your MLS system ID"
echo ""
read -rp "Enter your RESO API URL: " RESO_API_URL
read -rp "Enter your RESO Access Token: " RESO_ACCESS_TOKEN
read -rp "Enter your MLS ID: " RESO_MLS_ID

# Collect Follow Up Boss configuration
echo ""
echo "--- Follow Up Boss Setup ---"
echo "1. Go to https://app.followupboss.com/2/account/api"
echo "2. Generate a new API key"
echo ""
read -rp "Enter your Follow Up Boss API Key: " FUB_API_KEY
read -rp "Enter your FUB system identifier (optional, press Enter to skip): " FUB_SYSTEM

# Collect Zillow configuration
echo ""
echo "--- Zillow Setup ---"
echo "1. Go to https://www.zillow.com/howto/api/APIOverview.htm"
echo "2. Register for a Zillow API key (ZWSID)"
echo ""
read -rp "Enter your Zillow API Key (ZWSID): " ZILLOW_API_KEY

# Collect DocuSign configuration
echo ""
echo "--- DocuSign Setup ---"
echo "1. Go to https://admindemo.docusign.com/apps-and-keys"
echo "2. Create an application for real estate document signing"
echo ""
read -rp "Enter your DocuSign Integration Key: " DOCUSIGN_INTEGRATION_KEY
read -rp "Enter your DocuSign Secret Key: " DOCUSIGN_SECRET_KEY
read -rp "Enter your DocuSign Account ID: " DOCUSIGN_ACCOUNT_ID
read -rp "Enter DocuSign base URL (press Enter for demo): " DOCUSIGN_BASE_URL
DOCUSIGN_BASE_URL="${DOCUSIGN_BASE_URL:-https://demo.docusign.net}"

# Collect Matterport configuration
echo ""
echo "--- Matterport Setup ---"
echo "1. Go to https://my.matterport.com/settings/account/devtools"
echo "2. Create an API token with SDK access"
echo ""
read -rp "Enter your Matterport Token ID: " MATTERPORT_TOKEN_ID
read -rp "Enter your Matterport Token Secret: " MATTERPORT_TOKEN_SECRET

# Write .env file
cat > .env << EOF
# RESO MLS
RESO_API_URL=${RESO_API_URL}
RESO_ACCESS_TOKEN=${RESO_ACCESS_TOKEN}
RESO_MLS_ID=${RESO_MLS_ID}

# Follow Up Boss
FUB_API_KEY=${FUB_API_KEY}
FUB_SYSTEM=${FUB_SYSTEM}

# Zillow
ZILLOW_API_KEY=${ZILLOW_API_KEY}

# DocuSign
DOCUSIGN_INTEGRATION_KEY=${DOCUSIGN_INTEGRATION_KEY}
DOCUSIGN_SECRET_KEY=${DOCUSIGN_SECRET_KEY}
DOCUSIGN_ACCOUNT_ID=${DOCUSIGN_ACCOUNT_ID}
DOCUSIGN_BASE_URL=${DOCUSIGN_BASE_URL}

# Matterport
MATTERPORT_TOKEN_ID=${MATTERPORT_TOKEN_ID}
MATTERPORT_TOKEN_SECRET=${MATTERPORT_TOKEN_SECRET}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @mcp/server-reso-mls (etc.)"
echo ""
echo "NOTE: MLS data usage is governed by your MLS membership agreement."
echo "Ensure your use case complies with IDX/RETS display rules."
