#!/usr/bin/env bash
set -euo pipefail

# Creative MCP Bundle — Setup Script
# Configures Figma, Cloudinary, AWS S3, Mux Video, and Brandfetch MCP servers

echo "=== Creative MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect Figma configuration
echo "--- Figma Setup ---"
echo "1. Go to https://www.figma.com/developers/api#access-tokens"
echo "2. Generate a personal access token"
echo "3. Find your team ID in the URL when viewing a team page"
echo ""
read -rp "Enter your Figma Access Token: " FIGMA_ACCESS_TOKEN
read -rp "Enter your Figma Team ID (optional, press Enter to skip): " FIGMA_TEAM_ID

# Collect Cloudinary configuration
echo ""
echo "--- Cloudinary Setup ---"
echo "1. Go to https://console.cloudinary.com/settings/api-keys"
echo "2. Copy your Cloud Name, API Key, and API Secret"
echo ""
read -rp "Enter your Cloudinary Cloud Name: " CLOUDINARY_CLOUD_NAME
read -rp "Enter your Cloudinary API Key: " CLOUDINARY_API_KEY
read -rp "Enter your Cloudinary API Secret: " CLOUDINARY_API_SECRET

# Collect AWS S3 configuration
echo ""
echo "--- AWS S3 Asset Storage Setup ---"
echo "1. Go to https://console.aws.amazon.com/iam/home#/security_credentials"
echo "2. Create an access key with S3 permissions"
echo "3. Create or identify your S3 bucket for asset storage"
echo ""
read -rp "Enter your AWS Access Key ID: " AWS_ACCESS_KEY_ID
read -rp "Enter your AWS Secret Access Key: " AWS_SECRET_ACCESS_KEY
read -rp "Enter your AWS Region (press Enter for us-east-1): " AWS_REGION
AWS_REGION="${AWS_REGION:-us-east-1}"
read -rp "Enter your S3 Bucket Name: " S3_BUCKET_NAME

# Collect Mux Video configuration
echo ""
echo "--- Mux Video Setup ---"
echo "1. Go to https://dashboard.mux.com/settings/access-tokens"
echo "2. Create an access token with Video read/write permissions"
echo ""
read -rp "Enter your Mux Token ID: " MUX_TOKEN_ID
read -rp "Enter your Mux Token Secret: " MUX_TOKEN_SECRET

# Collect Brandfetch configuration
echo ""
echo "--- Brandfetch Setup ---"
echo "1. Go to https://developers.brandfetch.com/"
echo "2. Create an account and generate an API key"
echo ""
read -rp "Enter your Brandfetch API Key: " BRANDFETCH_API_KEY

# Write .env file
cat > .env << EOF
# Figma
FIGMA_ACCESS_TOKEN=${FIGMA_ACCESS_TOKEN}
FIGMA_TEAM_ID=${FIGMA_TEAM_ID}

# Cloudinary
CLOUDINARY_CLOUD_NAME=${CLOUDINARY_CLOUD_NAME}
CLOUDINARY_API_KEY=${CLOUDINARY_API_KEY}
CLOUDINARY_API_SECRET=${CLOUDINARY_API_SECRET}

# AWS S3 (Asset Storage)
AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}
AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}
AWS_REGION=${AWS_REGION}
S3_BUCKET_NAME=${S3_BUCKET_NAME}

# Mux Video
MUX_TOKEN_ID=${MUX_TOKEN_ID}
MUX_TOKEN_SECRET=${MUX_TOKEN_SECRET}

# Brandfetch
BRANDFETCH_API_KEY=${BRANDFETCH_API_KEY}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @mcp/server-figma (etc.)"
