#!/usr/bin/env bash
set -euo pipefail

# HR MCP Bundle — Setup Script
# Configures Greenhouse, BambooHR, and Slack MCP servers

echo "=== HR MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect Greenhouse configuration
echo "--- Greenhouse Setup ---"
echo "1. Go to Greenhouse → Configure → Dev Center → API Credentials"
echo "2. Create a Harvest API key with the following permissions:"
echo "   - Candidates: read/write"
echo "   - Jobs: read/write"
echo "   - Scorecards: read"
echo "   - Offers: read/write"
echo ""
read -rp "Enter your Greenhouse API Key: " GREENHOUSE_API_KEY

# Collect BambooHR configuration
echo ""
echo "--- BambooHR Setup ---"
echo "1. Go to BambooHR → Account → API Keys"
echo "2. Generate a new API key"
echo ""
read -rp "Enter your BambooHR API Key: " BAMBOOHR_API_KEY
read -rp "Enter your BambooHR subdomain (e.g., yourcompany): " BAMBOOHR_SUBDOMAIN

# Collect Slack configuration
echo ""
echo "--- Slack Setup ---"
echo "1. Go to https://api.slack.com/apps and create a new app"
echo "2. Add Bot Token Scopes: chat:write, channels:read, channels:history, users:read"
echo "3. Install to your workspace and copy the Bot Token"
echo ""
read -rp "Enter your Slack Bot Token (xoxb-...): " SLACK_BOT_TOKEN
read -rp "Enter your Slack Team ID (T0...): " SLACK_TEAM_ID

# Write .env file
cat > .env << EOF
# Greenhouse
GREENHOUSE_API_KEY=${GREENHOUSE_API_KEY}

# BambooHR
BAMBOOHR_API_KEY=${BAMBOOHR_API_KEY}
BAMBOOHR_SUBDOMAIN=${BAMBOOHR_SUBDOMAIN}

# Slack
SLACK_BOT_TOKEN=${SLACK_BOT_TOKEN}
SLACK_TEAM_ID=${SLACK_TEAM_ID}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @modelcontextprotocol/server-greenhouse (etc.)"
