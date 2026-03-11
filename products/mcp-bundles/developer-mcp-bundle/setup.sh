#!/usr/bin/env bash
set -euo pipefail

# Developer MCP Bundle — Setup Script
# Configures GitHub, Linear, and Sentry MCP servers

echo "=== Developer MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect GitHub configuration
echo "--- GitHub Setup ---"
echo "1. Go to https://github.com/settings/tokens"
echo "2. Create a fine-grained token with these permissions:"
echo "   - Repository: Read & Write (issues, PRs, code)"
echo "   - Actions: Read (workflow runs)"
echo ""
read -rp "Enter your GitHub Personal Access Token: " GITHUB_TOKEN
read -rp "Enter your GitHub org or username: " GITHUB_OWNER
read -rp "Enter default repo (optional, press Enter to skip): " GITHUB_REPO

# Collect Linear configuration
echo ""
echo "--- Linear Setup ---"
echo "1. Go to https://linear.app/settings/api"
echo "2. Create a personal API key"
echo ""
read -rp "Enter your Linear API Key (lin_api_...): " LINEAR_API_KEY
read -rp "Enter your Linear Team ID: " LINEAR_TEAM_ID

# Collect Sentry configuration
echo ""
echo "--- Sentry Setup ---"
echo "1. Go to https://sentry.io/settings/auth-tokens/"
echo "2. Create a token with project:read and event:read scopes"
echo ""
read -rp "Enter your Sentry Auth Token: " SENTRY_AUTH_TOKEN
read -rp "Enter your Sentry Org slug: " SENTRY_ORG
read -rp "Enter default Sentry project (optional, press Enter to skip): " SENTRY_PROJECT

# Write .env file
cat > .env << EOF
# GitHub
GITHUB_TOKEN=${GITHUB_TOKEN}
GITHUB_OWNER=${GITHUB_OWNER}
GITHUB_REPO=${GITHUB_REPO}

# Linear
LINEAR_API_KEY=${LINEAR_API_KEY}
LINEAR_TEAM_ID=${LINEAR_TEAM_ID}

# Sentry
SENTRY_AUTH_TOKEN=${SENTRY_AUTH_TOKEN}
SENTRY_ORG=${SENTRY_ORG}
SENTRY_PROJECT=${SENTRY_PROJECT}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @modelcontextprotocol/server-github (etc.)"
