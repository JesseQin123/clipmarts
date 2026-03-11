#!/usr/bin/env bash
set -euo pipefail

# Healthcare MCP Bundle — Setup Script
# Configures FHIR, Appointment Scheduler, and Secure Messaging MCP servers
# IMPORTANT: Ensure your deployment meets HIPAA compliance requirements

echo "=== Healthcare MCP Bundle Setup ==="
echo ""
echo "⚠  HIPAA NOTICE: This bundle handles Protected Health Information (PHI)."
echo "   Ensure your environment meets HIPAA technical safeguard requirements."
echo "   See README.md for compliance checklist."
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect FHIR configuration
echo "--- FHIR (EHR) Setup ---"
echo "1. Obtain SMART on FHIR credentials from your EHR vendor"
echo "2. Register a backend service application"
echo "3. Ensure R4 API endpoint is accessible"
echo ""
read -rp "Enter your FHIR Base URL (e.g., https://ehr.example.com/fhir/r4): " FHIR_BASE_URL
read -rp "Enter your FHIR Client ID: " FHIR_CLIENT_ID
read -rp "Enter your FHIR Client Secret: " FHIR_CLIENT_SECRET

# Collect Appointment Scheduler configuration
echo ""
echo "--- Appointment Scheduler Setup ---"
echo "1. Configure your scheduling system API access"
echo "2. Ensure provider calendars are connected"
echo ""
read -rp "Enter your Scheduler API Key: " SCHEDULER_API_KEY

# Collect Secure Messaging configuration
echo ""
echo "--- Secure Messaging Setup ---"
echo "1. Obtain API credentials from your HIPAA-compliant messaging provider"
echo "2. Verify end-to-end encryption is enabled"
echo ""
read -rp "Enter your Messaging API Key: " MESSAGING_API_KEY

# Write .env file
cat > .env << EOF
# FHIR (EHR)
FHIR_BASE_URL=${FHIR_BASE_URL}
FHIR_CLIENT_ID=${FHIR_CLIENT_ID}
FHIR_CLIENT_SECRET=${FHIR_CLIENT_SECRET}

# Appointment Scheduler
SCHEDULER_API_KEY=${SCHEDULER_API_KEY}

# Secure Messaging
MESSAGING_API_KEY=${MESSAGING_API_KEY}
EOF

chmod 600 .env

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env (permissions set to 600)"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Review HIPAA compliance checklist in README.md"
echo "  4. Test: npx @modelcontextprotocol/server-fhir (etc.)"
