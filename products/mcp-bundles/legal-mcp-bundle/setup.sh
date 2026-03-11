#!/usr/bin/env bash
set -euo pipefail

# Legal MCP Bundle — Setup Script
# Configures DocuSign, Clio, Westlaw, Contract Analyzer, and Compliance Tracker MCP servers

echo "=== Legal MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect DocuSign configuration
echo "--- DocuSign Setup ---"
echo "1. Go to https://admindemo.docusign.com/apps-and-keys"
echo "2. Create an application and note the Integration Key and Secret Key"
echo "3. Find your Account ID on the same page"
echo ""
read -rp "Enter your DocuSign Integration Key: " DOCUSIGN_INTEGRATION_KEY
read -rp "Enter your DocuSign Secret Key: " DOCUSIGN_SECRET_KEY
read -rp "Enter your DocuSign Account ID: " DOCUSIGN_ACCOUNT_ID
read -rp "Enter DocuSign base URL (press Enter for demo): " DOCUSIGN_BASE_URL
DOCUSIGN_BASE_URL="${DOCUSIGN_BASE_URL:-https://demo.docusign.net}"

# Collect Clio configuration
echo ""
echo "--- Clio Setup ---"
echo "1. Go to https://app.clio.com/nc/#/settings/developer_applications"
echo "2. Create an application and generate an API token"
echo ""
read -rp "Enter your Clio API Token: " CLIO_API_TOKEN
read -rp "Enter your Clio region (us/ca/eu, press Enter for us): " CLIO_REGION
CLIO_REGION="${CLIO_REGION:-us}"

# Collect Westlaw configuration
echo ""
echo "--- Westlaw Setup ---"
echo "1. Contact Thomson Reuters for Westlaw API access"
echo "2. Register your application at https://developer.thomsonreuters.com"
echo ""
read -rp "Enter your Westlaw Client ID: " WESTLAW_CLIENT_ID
read -rp "Enter your Westlaw Client Secret: " WESTLAW_CLIENT_SECRET

# Collect Contract Analyzer configuration
echo ""
echo "--- Contract Analyzer Setup ---"
echo "1. Sign up at your contract analysis provider"
echo "2. Generate an API key from the dashboard"
echo ""
read -rp "Enter your Contract Analyzer API Key: " CONTRACT_ANALYZER_API_KEY
read -rp "Enter contract storage path (press Enter for ./contracts): " CONTRACT_STORAGE_PATH
CONTRACT_STORAGE_PATH="${CONTRACT_STORAGE_PATH:-./contracts}"

# Collect Compliance Tracker configuration
echo ""
echo "--- Compliance Tracker Setup ---"
echo "1. Configure your compliance tracking provider"
echo "2. Generate an API key from the admin panel"
echo ""
read -rp "Enter your Compliance Tracker API Key: " COMPLIANCE_API_KEY
read -rp "Enter jurisdiction code (e.g., US, EU, UK; press Enter for US): " COMPLIANCE_JURISDICTION
COMPLIANCE_JURISDICTION="${COMPLIANCE_JURISDICTION:-US}"

# Create contract storage directory
mkdir -p "${CONTRACT_STORAGE_PATH}"

# Write .env file
cat > .env << EOF
# DocuSign
DOCUSIGN_INTEGRATION_KEY=${DOCUSIGN_INTEGRATION_KEY}
DOCUSIGN_SECRET_KEY=${DOCUSIGN_SECRET_KEY}
DOCUSIGN_ACCOUNT_ID=${DOCUSIGN_ACCOUNT_ID}
DOCUSIGN_BASE_URL=${DOCUSIGN_BASE_URL}

# Clio
CLIO_API_TOKEN=${CLIO_API_TOKEN}
CLIO_REGION=${CLIO_REGION}

# Westlaw
WESTLAW_CLIENT_ID=${WESTLAW_CLIENT_ID}
WESTLAW_CLIENT_SECRET=${WESTLAW_CLIENT_SECRET}

# Contract Analyzer
CONTRACT_ANALYZER_API_KEY=${CONTRACT_ANALYZER_API_KEY}
CONTRACT_STORAGE_PATH=${CONTRACT_STORAGE_PATH}

# Compliance Tracker
COMPLIANCE_API_KEY=${COMPLIANCE_API_KEY}
COMPLIANCE_JURISDICTION=${COMPLIANCE_JURISDICTION}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo "Created: ${CONTRACT_STORAGE_PATH}/"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @mcp/server-docusign (etc.)"
