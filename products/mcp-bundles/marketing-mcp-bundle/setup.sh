#!/usr/bin/env bash
set -euo pipefail

# Marketing MCP Bundle — Setup Script
# Configures Google Analytics, SEMrush, Buffer, Mailchimp, and Contentful MCP servers

echo "=== Marketing MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect Google Analytics configuration
echo "--- Google Analytics Setup ---"
echo "1. Go to https://console.cloud.google.com/apis/credentials"
echo "2. Create a Service Account and download the JSON key file"
echo "3. Enable the Google Analytics Data API"
echo "4. Add the service account email to your GA4 property"
echo ""
read -rp "Enter path to your GA service account JSON key: " GA_SERVICE_ACCOUNT_KEY
read -rp "Enter your GA4 Property ID (e.g., 123456789): " GA_PROPERTY_ID

# Collect SEMrush configuration
echo ""
echo "--- SEMrush Setup ---"
echo "1. Go to https://www.semrush.com/accounts/api/"
echo "2. Copy your API key from the dashboard"
echo ""
read -rp "Enter your SEMrush API Key: " SEMRUSH_API_KEY

# Collect Buffer configuration
echo ""
echo "--- Buffer Setup ---"
echo "1. Go to https://buffer.com/developers/api"
echo "2. Create an access token for your account"
echo ""
read -rp "Enter your Buffer Access Token: " BUFFER_ACCESS_TOKEN
read -rp "Enter your Buffer Organization ID (optional, press Enter to skip): " BUFFER_ORGANIZATION_ID

# Collect Mailchimp configuration
echo ""
echo "--- Mailchimp Setup ---"
echo "1. Go to https://us1.admin.mailchimp.com/account/api/"
echo "2. Create an API key"
echo "3. Your server prefix is the last part of your API key (e.g., us19)"
echo ""
read -rp "Enter your Mailchimp API Key: " MAILCHIMP_API_KEY
read -rp "Enter your Mailchimp server prefix (e.g., us19): " MAILCHIMP_SERVER_PREFIX

# Collect Contentful configuration
echo ""
echo "--- Contentful Setup ---"
echo "1. Go to https://app.contentful.com/account/profile/cma_tokens"
echo "2. Create a Content Management API token"
echo "3. Find your Space ID in Settings > General"
echo ""
read -rp "Enter your Contentful Space ID: " CONTENTFUL_SPACE_ID
read -rp "Enter your Contentful Delivery Access Token: " CONTENTFUL_ACCESS_TOKEN
read -rp "Enter your Contentful Management Token: " CONTENTFUL_MANAGEMENT_TOKEN

# Write .env file
cat > .env << EOF
# Google Analytics
GA_SERVICE_ACCOUNT_KEY=${GA_SERVICE_ACCOUNT_KEY}
GA_PROPERTY_ID=${GA_PROPERTY_ID}

# SEMrush
SEMRUSH_API_KEY=${SEMRUSH_API_KEY}

# Buffer
BUFFER_ACCESS_TOKEN=${BUFFER_ACCESS_TOKEN}
BUFFER_ORGANIZATION_ID=${BUFFER_ORGANIZATION_ID}

# Mailchimp
MAILCHIMP_API_KEY=${MAILCHIMP_API_KEY}
MAILCHIMP_SERVER_PREFIX=${MAILCHIMP_SERVER_PREFIX}

# Contentful
CONTENTFUL_SPACE_ID=${CONTENTFUL_SPACE_ID}
CONTENTFUL_ACCESS_TOKEN=${CONTENTFUL_ACCESS_TOKEN}
CONTENTFUL_MANAGEMENT_TOKEN=${CONTENTFUL_MANAGEMENT_TOKEN}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @mcp/server-google-analytics (etc.)"
