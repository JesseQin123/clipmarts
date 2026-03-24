---
name: Listing-to-Sale Workflow
description: Workflow recipe: Listing-to-Sale Workflow
slug: listing-to-sale
---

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


## Workflow Definition

```yaml
# Listing-to-Sale Workflow
# End-to-end e-commerce product lifecycle from listing through sale and restock
# Handles optimization, pricing, inventory, fulfillment, reviews, and restocking

name: listing-to-sale
version: "1.0"
description: Automate the e-commerce product lifecycle from listing creation through fulfillment, review collection, and restock triggers
industry: e-commerce

triggers:
  - type: manual
    label: Create new product listing
  - type: webhook
    source: pim-system
    event: product-data-ready
  - type: webhook
    source: supplier
    event: new-product-available
  - type: schedule
    cron: "0 */4 * * *"  # Every 4 hours for pricing and inventory sync

config:
  platforms: [shopify, amazon, walmart, ebay]
  primary_platform: shopify
  currency: USD
  warehouse_system: shipbob
  fulfillment_model: 3pl  # 3pl, fba, self-fulfillment

stages:
  # --- Stage 1: Product Data Import ---
  - id: product-import
    name: Import and normalize product data
    agent: import-agent
    skill: product-data-ingestion
    action: import-product
    input:
      source: "{{ trigger.source }}"
      product_data: "{{ trigger.product_data }}"
    config:
      required_fields:
        - sku
        - title
        - description
        - category
        - price
        - weight
        - dimensions
        - images
      normalization:
        - standardize-units
        - validate-barcodes
        - categorize-by-taxonomy
        - extract-attributes
      image_processing:
        - resize-to-platform-specs
        - remove-background
        - generate-alt-text
        - create-thumbnails
      duplicate_detection:
        match_on: [sku, upc, title-similarity]
    output: normalized_product
    timeout: 10m

  # --- Stage 2: Listing Optimization ---
  - id: listing-optimization
    name: Optimize listing for search and conversion
    agent: seo-agent
    skill: listing-optimizer
    action: optimize-listing
    input:
      product: "{{ stages.product-import.output }}"
    config:
      optimization_areas:
        - title-keywords
        - bullet-points
        - description-copy
        - backend-search-terms
        - category-placement
        - attribute-completion
      keyword_research:
        sources: [amazon-suggest, google-trends, competitor-analysis]
        include_long_tail: true
      a_b_test:
        enabled: true
        test_elements: [title, main-image, price-point]
        duration_days: 14
      platform_rules:
        amazon:
          title_max_chars: 200
          bullet_count: 5
        shopify:
          seo_title_max: 70
          meta_description_max: 160
      competitor_benchmarking: true
    output: optimized_listing
    timeout: 15m

  # --- Stage 3: Pricing Analysis ---
  - id: pricing-analysis
    name: Set competitive pricing strategy
    agent: pricing-agent
    skill: dynamic-pricing
    action: analyze-and-set-price
    input:
      product: "{{ stages.listing-optimization.output }}"
    config:
      pricing_strategy: competitive-margin
      competitor_monitoring:
        check_frequency_hours: 4
        sources: [amazon, walmart, google-shopping]
        match_by: [upc, asin, title-similarity]
      price_rules:
        min_margin_percent: 25
        max_discount_percent: 40
        price_match: true
        price_match_threshold_percent: 5
      dynamic_pricing:
        enabled: true
        factors: [demand, inventory-level, competitor-price, time-of-day, seasonality]
        update_frequency: daily
      map_compliance: true  # Minimum Advertised Price
      promotion_calendar: true
    output: pricing_result
    timeout: 10m

  # --- Stage 4: Inventory Sync ---
  - id: inventory-sync
    name: Synchronize inventory across all channels
    agent: inventory-agent
    skill: inventory-manager
    action: sync-inventory
    input:
      product: "{{ stages.pricing-analysis.output }}"
    config:
      sync_channels: "{{ config.platforms }}"
      warehouse_integration: "{{ config.warehouse_system }}"
      sync_frequency: realtime
      safety_stock:
        default: 10
        high_velocity: 25
        low_velocity: 5
      oversell_prevention: true
      allocation_strategy: proportional  # proportional, priority, manual
      multi_warehouse: true
      bundle_tracking: true
      incoming_inventory_tracking: true
    output: inventory_status
    timeout: 5m

  # --- Stage 5: Order Processing ---
  - id: order-processing
    name: Process incoming orders across channels
    agent: order-agent
    skill: order-processor
    action: process-order
    input:
      product: "{{ stages.inventory-sync.output }}"
    config:
      order_sources: "{{ config.platforms }}"
      processing_rules:
        - validate-payment
        - check-fraud-score
        - verify-address
        - apply-tax
        - check-inventory
        - select-warehouse
      fraud_detection:
        enabled: true
        threshold: medium
        actions: [hold-for-review, auto-cancel]
      address_validation:
        service: usps
        auto_correct: true
      order_routing:
        strategy: closest-warehouse
        consider: [inventory, shipping-cost, delivery-speed]
      consolidation: true  # combine multiple items
    rules:
      - if: "fraud_score == 'high'"
        action: hold-for-review
        notify: ops-team
      - if: "out_of_stock"
        action: backorder-or-cancel
        notify: customer
    output: processed_order
    timeout: 5m

  # --- Stage 6: Fulfillment ---
  - id: fulfillment
    name: Pick, pack, and ship orders
    agent: fulfillment-agent
    skill: fulfillment-orchestrator
    action: fulfill-order
    input:
      order: "{{ stages.order-processing.output }}"
    config:
      fulfillment_method: "{{ config.fulfillment_model }}"
      shipping_options:
        - carrier: usps
          services: [priority, first-class, ground]
        - carrier: ups
          services: [ground, 2-day, next-day]
        - carrier: fedex
          services: [home-delivery, express, ground]
      rate_shopping: true
      label_generation: true
      packing_slip: true
      customs_forms: true  # for international
      tracking_notification:
        channels: [email, sms]
        events: [shipped, out-for-delivery, delivered]
      returns_label: include
    output: fulfillment_result
    timeout: 10m

  # --- Stage 7: Review Collection ---
  - id: review-collection
    name: Solicit and manage product reviews
    agent: review-agent
    skill: review-manager
    action: collect-reviews
    input:
      order: "{{ stages.fulfillment.output }}"
    config:
      request_timing:
        first_request_days_after_delivery: 7
        follow_up_days: 14
        max_requests: 2
      request_channels: [email, sms]
      incentives:
        enabled: true
        type: discount-on-next-purchase
        value_percent: 10
      review_platforms: "{{ config.platforms }}"
      sentiment_analysis: true
      negative_review_alert:
        threshold_stars: 3
        action: route-to-support
      ugc_collection: true  # user-generated content (photos, videos)
      response_automation:
        positive: thank-you-template
        negative: escalate-to-support
    output: review_result
    timeout: 30d

  # --- Stage 8: Restock Trigger ---
  - id: restock-trigger
    name: Monitor inventory and trigger restock orders
    agent: restock-agent
    skill: restock-planner
    action: evaluate-restock
    input:
      product: "{{ stages.inventory-sync.output }}"
      sales: "{{ stages.order-processing.output }}"
    config:
      restock_model: demand-forecast
      forecast_window_days: 30
      lead_time_days: 14
      reorder_point_calculation: dynamic  # based on velocity + lead time
      safety_stock_multiplier: 1.5
      seasonal_adjustment: true
      min_order_quantity: true
      supplier_integration:
        auto_po: true
        preferred_suppliers: [primary, secondary]
        price_comparison: true
      alerts:
        low_stock_threshold: 15
        out_of_stock: immediate
        overstock_threshold: 90_days_supply
    rules:
      - if: "stock_level <= reorder_point"
        action: generate-purchase-order
        notify: purchasing-team
      - if: "stock_level == 0"
        action: emergency-restock
        notify: [purchasing-team, ops-manager]
      - if: "days_of_supply > overstock_threshold"
        action: suggest-promotion
        notify: marketing-team
    output: restock_result
    timeout: 5m

error_handling:
  max_retries: 2
  on_failure: notify-ops-team
  notification_channel: slack
  on_fulfillment_failure:
    action: reroute-to-backup-warehouse
    notify: ops-manager
  on_payment_failure:
    action: retry-payment
    max_retries: 3
    notify: customer
  on_inventory_discrepancy:
    action: pause-listing
    notify: warehouse-team

notifications:
  channels:
    - type: slack
      target: "#ecommerce-ops"
      events: [listing-live, order-received, fulfillment-issue, restock-needed]
    - type: email
      target: customer
      events: [order-confirmed, shipped, delivered, review-request]
    - type: sms
      target: customer
      events: [shipped, delivered]
    - type: webhook
      target: analytics-platform
      events: [sale-complete, return-initiated, review-received]
    - type: email
      target: purchasing-team
      events: [restock-needed, purchase-order-generated]

```
