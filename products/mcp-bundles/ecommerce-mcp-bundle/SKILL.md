---
name: E-commerce MCP Bundle
description: MCP server bundle: E-commerce MCP Bundle
slug: ecommerce-mcp-bundle
---

# E-commerce MCP Bundle

Pre-configured MCP servers for Shopify, Stripe, ShipStation, inventory management, and Google Merchant Center. A complete e-commerce operations stack that lets your AI agent manage products, process payments, fulfill orders, track inventory, and optimize product feeds.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **Shopify** | Products, orders, customers, inventory, collections, discounts, storefront content |
| **Stripe** | Payments, subscriptions, refunds, invoices, disputes, financial reports |
| **ShipStation** | Shipping labels, package tracking, carrier management, batch fulfillment, rate comparison |
| **Inventory Management** | Stock levels, warehouse locations, reorder alerts, multi-channel sync, transfer orders |
| **Google Merchant** | Product feeds, listing status, performance metrics, disapproval diagnostics, price competitiveness |

## Prerequisites

- Node.js 18+ and npx
- Shopify store with custom app access (Shopify Basic plan or higher)
- Stripe account with API keys
- ShipStation account with API access
- Inventory management service API credentials
- Google Merchant Center account with Content API enabled

## Quick Setup

```bash
chmod +x setup.sh
./setup.sh
```

The script collects your API tokens interactively and writes a `.env` file.

## Manual Setup

1. Copy `mcp-config.json` to your config directory:
   ```bash
   cp mcp-config.json ~/.claude/mcp-servers.json
   ```

2. Set environment variables:
   ```bash
   export SHOPIFY_STORE_URL="your-store.myshopify.com"
   export SHOPIFY_ACCESS_TOKEN="shpat_your_token"
   export STRIPE_SECRET_KEY="sk_test_your_key"
   export SHIPSTATION_API_KEY="your_api_key"
   export SHIPSTATION_API_SECRET="your_api_secret"
   export INVENTORY_API_KEY="your_inventory_key"
   export GOOGLE_MERCHANT_ID="123456789"
   export GOOGLE_MERCHANT_CREDENTIALS="/path/to/credentials.json"
   ```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `SHOPIFY_STORE_URL` | Yes | Your Shopify store URL (e.g., your-store.myshopify.com) |
| `SHOPIFY_ACCESS_TOKEN` | Yes | Shopify Admin API access token (starts with shpat_) |
| `STRIPE_SECRET_KEY` | Yes | Stripe secret key (sk_test_ for testing, sk_live_ for production) |
| `STRIPE_WEBHOOK_SECRET` | No | Stripe webhook signing secret (for event verification) |
| `SHIPSTATION_API_KEY` | Yes | ShipStation API key |
| `SHIPSTATION_API_SECRET` | Yes | ShipStation API secret |
| `INVENTORY_API_KEY` | Yes | Inventory management service API key |
| `INVENTORY_WAREHOUSE_ID` | No | Default warehouse ID (auto-detected if not set) |
| `GOOGLE_MERCHANT_ID` | Yes | Google Merchant Center account ID |
| `GOOGLE_MERCHANT_CREDENTIALS` | Yes | Path to Google service account credentials JSON |

## Troubleshooting

### Shopify returns 401 or 403
- Custom app tokens start with `shpat_` — ensure you copied the full token
- Check that the app has the required API scopes in your Shopify admin
- The store URL should not include `https://` or trailing slashes

### Stripe payment operations fail
- Use `sk_test_` keys during development — never test with live keys
- If webhooks fail, verify `STRIPE_WEBHOOK_SECRET` matches the endpoint in your Stripe dashboard
- Ensure your Stripe account has completed identity verification for live mode

### ShipStation rate errors
- ShipStation API allows 40 requests per minute with a 60-second throttle window
- Batch operations (e.g., creating multiple labels) should use the bulk endpoints
- Verify carrier accounts are connected in ShipStation settings

### Google Merchant products disapproved
- Common disapproval reasons: missing GTIN, price mismatch, unavailable landing page
- Ensure product data matches your website exactly (price, availability, title)
- The Content API service account needs user-level access in Merchant Center

### Inventory sync discrepancies
- Multi-channel selling can cause race conditions — use inventory reservations when possible
- Verify the warehouse ID is correct if stock levels seem wrong
- Check sync frequency settings; real-time sync may require a webhook configuration

## Security Notes

- Always use Stripe test mode keys (`sk_test_`) during development
- Shopify access tokens grant full Admin API access — treat as highly sensitive
- Never commit `.env` or credentials files to version control
- Rotate API keys every 90 days
- Use IP allowlisting for ShipStation API access when possible
- Store Google credentials JSON outside your project directory
- Monitor Stripe webhook delivery logs for failed events


## MCP Configuration

```json
{
  "mcpServers": {
    "shopify": {
      "command": "npx",
      "args": ["-y", "@mcp/server-shopify"],
      "env": {
        "SHOPIFY_STORE_URL": "${SHOPIFY_STORE_URL}",
        "SHOPIFY_ACCESS_TOKEN": "${SHOPIFY_ACCESS_TOKEN}"
      },
      "description": "Manage products, orders, customers, inventory, and storefront content via the Shopify Admin API"
    },
    "stripe-payments": {
      "command": "npx",
      "args": ["-y", "@mcp/server-stripe"],
      "env": {
        "STRIPE_SECRET_KEY": "${STRIPE_SECRET_KEY}",
        "STRIPE_WEBHOOK_SECRET": "${STRIPE_WEBHOOK_SECRET:-}"
      },
      "description": "Process payments, manage subscriptions, issue refunds, and view financial reports via Stripe"
    },
    "shipstation": {
      "command": "npx",
      "args": ["-y", "@mcp/server-shipstation"],
      "env": {
        "SHIPSTATION_API_KEY": "${SHIPSTATION_API_KEY}",
        "SHIPSTATION_API_SECRET": "${SHIPSTATION_API_SECRET}"
      },
      "description": "Create shipping labels, track packages, manage carriers, and automate fulfillment via ShipStation"
    },
    "inventory-management": {
      "command": "npx",
      "args": ["-y", "@mcp/server-inventory"],
      "env": {
        "INVENTORY_API_KEY": "${INVENTORY_API_KEY}",
        "INVENTORY_WAREHOUSE_ID": "${INVENTORY_WAREHOUSE_ID:-}"
      },
      "description": "Track stock levels, manage warehouse locations, set reorder points, and sync inventory across channels"
    },
    "google-merchant": {
      "command": "npx",
      "args": ["-y", "@mcp/server-google-merchant"],
      "env": {
        "GOOGLE_MERCHANT_ID": "${GOOGLE_MERCHANT_ID}",
        "GOOGLE_MERCHANT_CREDENTIALS": "${GOOGLE_MERCHANT_CREDENTIALS}"
      },
      "description": "Manage product feeds, monitor listing status, view performance data, and handle product disapprovals in Google Merchant Center"
    }
  }
}

```
