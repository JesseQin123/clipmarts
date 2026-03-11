#!/usr/bin/env bash
set -euo pipefail

# E-commerce MCP Bundle — Setup Script
# Configures Shopify, Stripe, ShipStation, Inventory Management, and Google Merchant MCP servers

echo "=== E-commerce MCP Bundle Setup ==="
echo ""

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "Error: Node.js is required. Install from https://nodejs.org"; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Error: npx is required (comes with Node.js)"; exit 1; }

# Collect Shopify configuration
echo "--- Shopify Setup ---"
echo "1. Go to https://your-store.myshopify.com/admin/settings/apps/development"
echo "2. Create a custom app with Admin API access"
echo "3. Grant scopes: read_products, write_products, read_orders, write_orders, read_inventory"
echo ""
read -rp "Enter your Shopify store URL (e.g., your-store.myshopify.com): " SHOPIFY_STORE_URL
read -rp "Enter your Shopify Admin API Access Token: " SHOPIFY_ACCESS_TOKEN

# Collect Stripe configuration
echo ""
echo "--- Stripe Setup ---"
echo "1. Go to https://dashboard.stripe.com/apikeys"
echo "2. Copy your Secret Key (starts with sk_test_ or sk_live_)"
echo ""
read -rp "Enter your Stripe Secret Key: " STRIPE_SECRET_KEY
read -rp "Enter your Stripe Webhook Secret (optional, press Enter to skip): " STRIPE_WEBHOOK_SECRET

# Collect ShipStation configuration
echo ""
echo "--- ShipStation Setup ---"
echo "1. Go to https://ss.shipstation.com/#/settings/api"
echo "2. Generate API keys"
echo ""
read -rp "Enter your ShipStation API Key: " SHIPSTATION_API_KEY
read -rp "Enter your ShipStation API Secret: " SHIPSTATION_API_SECRET

# Collect Inventory Management configuration
echo ""
echo "--- Inventory Management Setup ---"
echo "1. Configure your inventory management provider"
echo "2. Generate an API key from the admin dashboard"
echo ""
read -rp "Enter your Inventory API Key: " INVENTORY_API_KEY
read -rp "Enter your default Warehouse ID (optional, press Enter to skip): " INVENTORY_WAREHOUSE_ID

# Collect Google Merchant Center configuration
echo ""
echo "--- Google Merchant Center Setup ---"
echo "1. Go to https://console.cloud.google.com/apis/credentials"
echo "2. Create a service account with Content API access"
echo "3. Add the service account to your Merchant Center account"
echo "4. Find your Merchant ID at https://merchants.google.com/"
echo ""
read -rp "Enter your Google Merchant Center ID: " GOOGLE_MERCHANT_ID
read -rp "Enter path to your Google service account credentials JSON: " GOOGLE_MERCHANT_CREDENTIALS

# Write .env file
cat > .env << EOF
# Shopify
SHOPIFY_STORE_URL=${SHOPIFY_STORE_URL}
SHOPIFY_ACCESS_TOKEN=${SHOPIFY_ACCESS_TOKEN}

# Stripe
STRIPE_SECRET_KEY=${STRIPE_SECRET_KEY}
STRIPE_WEBHOOK_SECRET=${STRIPE_WEBHOOK_SECRET}

# ShipStation
SHIPSTATION_API_KEY=${SHIPSTATION_API_KEY}
SHIPSTATION_API_SECRET=${SHIPSTATION_API_SECRET}

# Inventory Management
INVENTORY_API_KEY=${INVENTORY_API_KEY}
INVENTORY_WAREHOUSE_ID=${INVENTORY_WAREHOUSE_ID}

# Google Merchant Center
GOOGLE_MERCHANT_ID=${GOOGLE_MERCHANT_ID}
GOOGLE_MERCHANT_CREDENTIALS=${GOOGLE_MERCHANT_CREDENTIALS}
EOF

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Written: .env"
echo ""
echo "Next steps:"
echo "  1. Copy mcp-config.json to your Claude/Paperclip config directory"
echo "  2. Source the .env file or set the variables in your shell"
echo "  3. Test: npx @mcp/server-shopify (etc.)"
echo ""
echo "WARNING: Your Stripe Secret Key grants full API access."
echo "Use test mode keys (sk_test_) during development."
