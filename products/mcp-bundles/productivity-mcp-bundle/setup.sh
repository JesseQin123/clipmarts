#!/usr/bin/env bash
set -euo pipefail

# Productivity MCP Bundle — Setup Script
# Configures Slack, Gmail, and Google Calendar MCP servers

echo "=== Productivity MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Create credentials directory
mkdir -p credentials
echo "Created credentials/ directory"

# Collect Slack configuration
echo ""
echo "--- Slack Setup ---"
echo "1. Go to https://api.slack.com/apps and create a new app"
echo "2. Add Bot Token Scopes: channels:read, channels:history, chat:write, reactions:read, reactions:write"
echo "3. Install the app to your workspace"
echo ""
read -rp "Enter your Slack Bot Token (xoxb-...): " SLACK_BOT_TOKEN
read -rp "Enter your Slack Team ID (T...): " SLACK_TEAM_ID

# Collect Gmail configuration
echo ""
echo "--- Gmail Setup ---"
echo "1. Go to https://console.cloud.google.com/apis/credentials"
echo "2. Create OAuth 2.0 credentials (Desktop application)"
echo "3. Download the JSON credentials file"
echo ""
read -rp "Path to Gmail OAuth credentials JSON: " GMAIL_CREDS_PATH
if [ -f "$GMAIL_CREDS_PATH" ]; then
  cp "$GMAIL_CREDS_PATH" credentials/gmail.json
  echo "Copied Gmail credentials to credentials/gmail.json"
else
  echo "Warning: File not found at $GMAIL_CREDS_PATH — you'll need to add it manually"
fi

# Collect Google Calendar configuration
echo ""
echo "--- Google Calendar Setup ---"
echo "If using the same Google OAuth app, the same credentials file works."
read -rp "Use same credentials for Calendar? (y/n): " SAME_CREDS
if [ "$SAME_CREDS" = "y" ] && [ -f "credentials/gmail.json" ]; then
  cp credentials/gmail.json credentials/gcal.json
  echo "Copied credentials to credentials/gcal.json"
else
  read -rp "Path to Calendar OAuth credentials JSON: " GCAL_CREDS_PATH
  if [ -f "$GCAL_CREDS_PATH" ]; then
    cp "$GCAL_CREDS_PATH" credentials/gcal.json
  else
    echo "Warning: File not found — you'll need to add it manually"
  fi
fi

# Write .env file
cat > .env << EOF
SLACK_BOT_TOKEN=${SLACK_BOT_TOKEN}
SLACK_TEAM_ID=${SLACK_TEAM_ID}
GMAIL_CREDENTIALS_PATH=./credentials/gmail.json
GMAIL_TOKEN_PATH=./credentials/gmail-token.json
GCAL_CREDENTIALS_PATH=./credentials/gcal.json
GCAL_TOKEN_PATH=./credentials/gcal-token.json
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env, credentials/"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test each server: npx @modelcontextprotocol/server-slack (etc.)"
echo ""
echo "Note: On first Gmail/Calendar use, you'll be prompted to authorize in your browser."
