#!/usr/bin/env bash
set -euo pipefail

# Education MCP Bundle — Setup Script
# Configures Canvas LMS, Google Classroom, Turnitin, Assessment Tools, and PowerSchool MCP servers

echo "=== Education MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect Canvas LMS configuration
echo "--- Canvas LMS Setup ---"
echo "1. Go to your Canvas instance > Account > Settings > Approved Integrations"
echo "2. Generate a new access token"
echo "3. Your API URL is your Canvas domain + /api/v1 (e.g., https://school.instructure.com/api/v1)"
echo ""
read -rp "Enter your Canvas API URL (e.g., https://school.instructure.com/api/v1): " CANVAS_API_URL
read -rp "Enter your Canvas Access Token: " CANVAS_ACCESS_TOKEN

# Collect Google Classroom configuration
echo ""
echo "--- Google Classroom Setup ---"
echo "1. Go to https://console.cloud.google.com/apis/credentials"
echo "2. Create OAuth 2.0 credentials for a desktop application"
echo "3. Enable the Google Classroom API"
echo "4. Download the credentials JSON file"
echo ""
read -rp "Enter path to your Google credentials JSON file: " GOOGLE_CLASSROOM_CREDENTIALS
read -rp "Enter your Google OAuth refresh token: " GOOGLE_CLASSROOM_TOKEN

# Collect Turnitin configuration
echo ""
echo "--- Turnitin Setup ---"
echo "1. Contact your institution's Turnitin administrator"
echo "2. Request API access credentials from the Turnitin Integrations portal"
echo ""
read -rp "Enter your Turnitin API Key: " TURNITIN_API_KEY
read -rp "Enter your Turnitin API URL (press Enter for default): " TURNITIN_API_URL
TURNITIN_API_URL="${TURNITIN_API_URL:-https://api.turnitin.com/api/v1}"

# Collect Assessment Tools configuration
echo ""
echo "--- Assessment Tools Setup ---"
echo "1. Sign up at your assessment platform provider"
echo "2. Generate an API key from the admin dashboard"
echo ""
read -rp "Enter your Assessment Tools API Key: " ASSESSMENT_API_KEY
read -rp "Enter your Institution ID: " ASSESSMENT_INSTITUTION_ID

# Collect PowerSchool configuration
echo ""
echo "--- PowerSchool SIS Setup ---"
echo "1. Go to your PowerSchool Admin > System > API Management"
echo "2. Create a new plugin application and note the Client ID and Secret"
echo "3. Your API URL is your PowerSchool server URL (e.g., https://school.powerschool.com)"
echo ""
read -rp "Enter your PowerSchool API URL: " POWERSCHOOL_API_URL
read -rp "Enter your PowerSchool Client ID: " POWERSCHOOL_CLIENT_ID
read -rp "Enter your PowerSchool Client Secret: " POWERSCHOOL_CLIENT_SECRET

# Write .env file
cat > .env << EOF
# Canvas LMS
CANVAS_API_URL=${CANVAS_API_URL}
CANVAS_ACCESS_TOKEN=${CANVAS_ACCESS_TOKEN}

# Google Classroom
GOOGLE_CLASSROOM_CREDENTIALS=${GOOGLE_CLASSROOM_CREDENTIALS}
GOOGLE_CLASSROOM_TOKEN=${GOOGLE_CLASSROOM_TOKEN}

# Turnitin
TURNITIN_API_KEY=${TURNITIN_API_KEY}
TURNITIN_API_URL=${TURNITIN_API_URL}

# Assessment Tools
ASSESSMENT_API_KEY=${ASSESSMENT_API_KEY}
ASSESSMENT_INSTITUTION_ID=${ASSESSMENT_INSTITUTION_ID}

# PowerSchool SIS
POWERSCHOOL_API_URL=${POWERSCHOOL_API_URL}
POWERSCHOOL_CLIENT_ID=${POWERSCHOOL_CLIENT_ID}
POWERSCHOOL_CLIENT_SECRET=${POWERSCHOOL_CLIENT_SECRET}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @mcp/server-canvas-lms (etc.)"
echo ""
echo "IMPORTANT: Student data is protected under FERPA. Ensure your"
echo "institution has approved this integration before processing student records."
