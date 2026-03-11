# Listing-to-Sale Workflow

A complete e-commerce product lifecycle automation from listing creation through fulfillment, review collection, and automated restocking. Built for online retailers, DTC brands, and marketplace sellers.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Product Data Import** | Normalize product data, process images, detect duplicates |
| **Listing Optimization** | SEO-optimize titles, descriptions, and keywords per platform |
| **Pricing Analysis** | Competitive pricing with dynamic adjustments and MAP compliance |
| **Inventory Sync** | Real-time inventory sync across all sales channels with oversell prevention |
| **Order Processing** | Multi-channel order intake with fraud detection and address validation |
| **Fulfillment** | Rate-shop carriers, generate labels, send tracking notifications |
| **Review Collection** | Automated review requests with sentiment analysis and UGC collection |
| **Restock Trigger** | Demand forecasting with automatic purchase order generation |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r listing-to-sale/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - E-commerce Platforms (Shopify, Amazon Seller Central, Walmart, eBay)
   - Warehouse/3PL (ShipBob, ShipStation, or FBA)
   - Shipping Carriers (USPS, UPS, FedEx)
   - Email/SMS Service (for customer notifications)
   - Slack (team notifications)
   - PIM System (optional, for product data management)

3. Configure platform credentials:
   - Add API keys for each sales channel
   - Connect warehouse integration
   - Set up carrier accounts for rate shopping

4. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## E-Commerce Lifecycle Flow

```
Product Import --> Listing Optimization --> Pricing Analysis --> Inventory Sync
                                                                      |
                                                              Order Processing
                                                                      |
                                                                Fulfillment
                                                                 /        \
                                                     Review Collection   Restock Trigger
                                                                              |
                                                                     Purchase Order
```

## Customization

- **Sales channels**: Update `config.platforms` to your active marketplaces
- **Fulfillment model**: Switch `config.fulfillment_model` between 3pl, fba, or self-fulfillment
- **Pricing strategy**: Change `pricing-analysis.config.pricing_strategy` and margin rules
- **Safety stock**: Adjust `inventory-sync.config.safety_stock` by velocity category
- **Fraud threshold**: Tune `order-processing.config.fraud_detection.threshold`
- **Shipping carriers**: Modify `fulfillment.config.shipping_options` for your carrier accounts
- **Review timing**: Change `review-collection.config.request_timing` delays
- **Restock model**: Update `restock-trigger.config.forecast_window_days` and lead times
- **A/B testing**: Enable `listing-optimization.config.a_b_test` for conversion optimization

## Expected Outputs

- Optimized product listings published across all sales channels
- Competitive pricing with automatic adjustments
- Synchronized inventory with oversell prevention
- Processed orders with fraud screening and address validation
- Shipped orders with tracking notifications to customers
- Review collection campaigns with sentiment analysis
- Automated restock purchase orders based on demand forecasting

## Best Used With

- E-Commerce MCP Bundle (Shopify, Amazon, shipping carrier integrations)
- Product Copywriting Agent skill (for listing content generation)
- Demand Forecasting Agent skill (for advanced inventory planning)
