#!/usr/bin/env bash
set -euo pipefail

# Research MCP Bundle — Setup Script
# Configures Brave Search, PDF Reader, and Database MCP servers

echo "=== Research MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Create upload directory for PDFs
mkdir -p uploads
echo "Created uploads/ directory for PDF files"

# Collect Brave Search configuration
echo ""
echo "--- Brave Search Setup ---"
echo "1. Go to https://brave.com/search/api/"
echo "2. Sign up for the free tier (2,000 queries/month)"
echo "3. Copy your API key"
echo ""
read -rp "Enter your Brave Search API Key: " BRAVE_API_KEY

# Database configuration
echo ""
echo "--- Database Setup ---"
echo "Enter your PostgreSQL connection string."
echo "Format: postgresql://user:password@host:port/database"
echo "(Press Enter to skip if not using a database)"
echo ""
read -rp "Database URL: " DATABASE_URL

DB_READ_ONLY="true"
if [ -n "$DATABASE_URL" ]; then
  read -rp "Allow write queries? (y/n, default: n): " ALLOW_WRITE
  if [ "$ALLOW_WRITE" = "y" ]; then
    DB_READ_ONLY="false"
    echo "Warning: Write access enabled. Be careful with DELETE/UPDATE queries."
  fi
fi

# PDF Reader configuration
echo ""
echo "--- PDF Reader Setup ---"
read -rp "Max PDF file size in MB (default: 50): " MAX_SIZE
MAX_FILE_SIZE_MB="${MAX_SIZE:-50}"

# Write .env file
cat > .env << EOF
# Brave Search
BRAVE_API_KEY=${BRAVE_API_KEY}

# PDF Reader
MAX_FILE_SIZE_MB=${MAX_FILE_SIZE_MB}
UPLOAD_DIR=./uploads

# Database
DATABASE_URL=${DATABASE_URL}
DB_READ_ONLY=${DB_READ_ONLY}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env, uploads/"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env or set the variables in your shell"
echo "  3. Place PDF files in uploads/ for the PDF reader to access"
echo "  4. Test: npx @modelcontextprotocol/server-brave-search (etc.)"
