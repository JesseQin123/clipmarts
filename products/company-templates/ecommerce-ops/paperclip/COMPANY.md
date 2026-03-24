---
schema: agentcompanies/v1
kind: company
slug: ecommerce-ops-hq
name: Ecommerce Ops Hq
description: Full e-commerce operations center for Shopify and WooCommerce stores
agents: [ops-manager, customer-support, refund-processor, inventory-monitor, reorder-agent, pricing-analyst, fulfillment-tracker, returns-handler, review-responder, analytics-reporter]
---

# E-commerce Operations HQ Template

A 10-agent operations center for e-commerce businesses. Handles customer support, inventory, fulfillment, pricing, and reporting.

## Agents

| Agent | Role | Schedule |
|-------|------|----------|
| **ops-manager** | Oversee operations, handle escalations | Daily briefing 8am |
| **customer-support** | Respond to tickets, answer questions | On ticket creation |
| **refund-processor** | Process refunds under $50 | On refund request |
| **inventory-monitor** | Track stock levels | Every 4 hours |
| **reorder-agent** | Generate purchase orders | On low-stock alert |
| **pricing-analyst** | Monitor competitors, adjust prices | Daily 6am |
| **fulfillment-tracker** | Track shipments, detect delays | Every 2 hours |
| **returns-handler** | Process returns, restock, issue credits | On return initiated |
| **review-responder** | Respond to product reviews | On new review |
| **analytics-reporter** | Daily P&L, weekly ops reports | Daily 8pm / Monday 9am |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r ecommerce-ops/ ~/.paperclip/companies/
   ```

2. Load the company:
   ```bash
   paperclip company load company.yaml
   ```

3. Connect MCP servers for Shopify and Zendesk.

4. Configure inventory thresholds in `company.yaml` to match your restock timelines.

## Customization

- **Refund limits**: Adjust `refund-processor.limits.refund_max_usd`
- **Stock thresholds**: Change `inventory-monitor.config` day values
- **Pricing guardrails**: Modify `pricing-analyst.config` margin and change limits
- **Support SLA**: Update `customer-support.config.response_time_target`

## Requirements

- Paperclip v0.1+ or Claude Code
- Shopify MCP server
- Zendesk MCP server (for customer support, optional)
