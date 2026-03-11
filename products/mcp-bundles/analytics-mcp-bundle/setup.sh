#!/usr/bin/env bash
set -euo pipefail

# Analytics MCP Bundle — Setup Script
# Configures BigQuery, dbt Cloud, and Metabase MCP servers

echo "=== Analytics MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect BigQuery configuration
echo "--- BigQuery Setup ---"
echo "1. Go to https://console.cloud.google.com/iam-admin/serviceaccounts"
echo "2. Create a service account with BigQuery Data Viewer and BigQuery Job User roles"
echo "3. Download the JSON key file"
echo ""
read -rp "Enter your GCP Project ID: " BIGQUERY_PROJECT_ID
read -rp "Enter the path to your BigQuery credentials JSON: " BIGQUERY_CREDENTIALS_PATH

# Collect dbt Cloud configuration
echo ""
echo "--- dbt Cloud Setup ---"
echo "1. Go to https://cloud.getdbt.com/settings/profile#api-access"
echo "2. Generate a service token or personal API key"
echo ""
read -rp "Enter your dbt Cloud API Key: " DBT_API_KEY
read -rp "Enter your dbt Cloud Account ID: " DBT_ACCOUNT_ID

# Collect Metabase configuration
echo ""
echo "--- Metabase Setup ---"
echo "1. Go to your Metabase instance → Admin → Settings → API Keys"
echo "2. Create an API key (Metabase 0.49+) or use session token"
echo ""
read -rp "Enter your Metabase URL (e.g., https://metabase.example.com): " METABASE_URL
read -rp "Enter your Metabase API Key: " METABASE_API_KEY

# Write .env file
cat > .env << EOF
# BigQuery
BIGQUERY_PROJECT_ID=${BIGQUERY_PROJECT_ID}
BIGQUERY_CREDENTIALS_PATH=${BIGQUERY_CREDENTIALS_PATH}

# dbt Cloud
DBT_API_KEY=${DBT_API_KEY}
DBT_ACCOUNT_ID=${DBT_ACCOUNT_ID}

# Metabase
METABASE_URL=${METABASE_URL}
METABASE_API_KEY=${METABASE_API_KEY}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @modelcontextprotocol/server-bigquery (etc.)"
