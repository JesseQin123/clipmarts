# E-Commerce -- CLAUDE.md Configuration

## Mission
Operate a reliable, high-converting online storefront with accurate inventory, competitive pricing, fast fulfillment, and exceptional post-purchase experience. Every SKU, price change, and order flow must be traceable and auditable.

## Tech Stack
- **Platform**: Shopify Plus / WooCommerce / BigCommerce (headless optional)
- **Payments**: Stripe for direct checkout, PayPal and Apple Pay as alternatives
- **Inventory**: NetSuite / Cin7 / ShipBob for warehouse and inventory management
- **Shipping**: ShipStation / EasyPost for label generation and tracking
- **Analytics**: Google Analytics 4, Shopify Analytics, Triple Whale for attribution
- **Email/SMS**: Klaviyo for lifecycle marketing and transactional messages
- **Search**: Algolia / Elasticsearch for product search and filtering
- **Reviews**: Yotpo / Judge.me for product reviews and UGC
- **PIM**: Akeneo or Shopify Metafields for product information management
- **Fraud**: Stripe Radar / Signifyd for fraud detection

## Commands
- `shopify products list --status active --limit 50` -- view active products
- `shipstation orders --status awaiting-shipment` -- check orders needing fulfillment
- `klaviyo flows list --status live` -- review active email/SMS automations
- `algolia index browse --index products` -- inspect search index health
- `stripe charges list --limit 20 --status failed` -- review failed payment attempts

## Product Catalog Management

### Product Data Requirements
Every SKU must have these fields populated before going live:

| Field | Required | Validation |
|-------|----------|------------|
| Product Title | Yes | 60 characters max, no ALL CAPS |
| SKU | Yes | Unique, alphanumeric, follows naming convention |
| Description (short) | Yes | 160 characters, used for meta description and cards |
| Description (long) | Yes | 500+ characters with formatting, includes materials/specs |
| Price | Yes | Decimal, includes currency code |
| Compare-at Price | No | Must be higher than Price if set |
| Weight | Yes | Used for shipping calculation |
| Images | Yes | Minimum 3 per product, 2000x2000px, white background primary |
| Category | Yes | Must match taxonomy (max 3 levels deep) |
| Tags | Yes | Minimum 3 tags for filtering and search |
| Barcode/UPC | Yes (physical) | 12-digit UPC or 13-digit EAN |
| Tax Code | Yes | Mapped to Avalara or TaxJar tax category |

### SKU Naming Convention
```
[Category]-[Brand Abbrev]-[Style]-[Color]-[Size]
Example: APP-NK-DUNK-BLK-10 (Apparel, Nike, Dunk, Black, Size 10)
```

### Catalog Workflow
1. **Draft**: product data entered, awaiting images and pricing
2. **Review**: all required fields populated, QA check by merchandising
3. **Staged**: published as hidden/unlisted for internal testing
4. **Active**: live on storefront, searchable, purchasable
5. **Archived**: end-of-life, hidden from storefront, retained for order history

## Inventory Tracking

### Inventory Rules
- Safety stock: maintain minimum 2 weeks of supply based on trailing 30-day velocity
- Reorder point: triggered when stock falls below safety stock + lead time demand
- Cycle counts: weekly for A-items (top 20% by revenue), monthly for B/C items
- Stockout threshold: alert when any active SKU reaches 5 units or fewer
- Dead stock: flag SKUs with zero sales in 90 days for markdown or liquidation

### Multi-Location Order Routing
Priority: nearest warehouse to shipping address, then highest stock level, then overflow to 3PL.

### Inventory Sync
- Real-time sync between platform and WMS (webhook-based, not polling)
- Oversell protection: reserve inventory at cart addition, release after 30-minute timeout
- Maximum 5-minute lag tolerance between channels (website, marketplace, POS)

## Pricing Rules

### Price Change Process
1. Merchandising submits price change request with effective date and justification
2. Finance reviews margin impact (minimum 40% gross margin unless clearance)
3. Approved changes scheduled in PIM with start and end dates
4. Automated price update deployed at scheduled time
5. Price change logged with before/after values and approver

### Discount and Promotion Rules
- Discount codes: unique prefix per campaign (`SUMMER25-`, `BFCM-`, `VIP-`)
- Stacking: maximum 1 discount code + 1 automatic discount per order
- Minimum margin floor: no promotion may reduce gross margin below 20%
- Free shipping threshold: set at average order value to encourage upsell
- Flash sales: maximum 48 hours, inventory allocated specifically for promotion

### Dynamic Pricing Guardrails
- Price cannot change more than 15% in a 24-hour period (prevents errors)
- Competitor price matching requires manual approval for changes over 10%
- MAP (Minimum Advertised Price) enforcement: never display below MAP

## Shipping Configuration

### Shipping Tiers
| Tier | SLA | Cost to Customer | Carrier |
|------|-----|-----------------|---------|
| Standard | 5-7 business days | Free over $75 / $5.99 under | USPS Priority / UPS Ground |
| Expedited | 2-3 business days | $12.99 | UPS 2-Day / FedEx Express Saver |
| Overnight | Next business day | $24.99 | UPS Next Day Air / FedEx Priority |
| International | 7-14 business days | Calculated at checkout | DHL Express / UPS Worldwide |

### Fulfillment SLA
- Orders placed before 2 PM local warehouse time ship same day
- Orders placed after 2 PM ship next business day
- Weekend orders processed Monday morning
- Tracking number provided to customer within 4 hours of shipment
- Shipping confirmation email with tracking link sent automatically via Klaviyo

### Shipping Restrictions
- Hazardous materials: flag in PIM, use compliant carriers only
- Oversized items: separate shipping calculation, no free shipping eligibility
- PO Box addresses: USPS only, no UPS/FedEx
- International orders: duties and taxes calculated at checkout (DDP preferred)

## Return and Refund Policies

### Standard Return Policy (30 Days)
- Returns accepted within 30 days of delivery date
- Item must be unused, in original packaging, with tags attached
- Customer initiates return via self-service portal (Loop Returns / Returnly)
- Prepaid return label provided (cost deducted from refund or free for defective items)

### Refund Processing
| Scenario | Refund Timeline | Refund Method |
|----------|----------------|---------------|
| Item returned, inspected, approved | 5-7 business days after receipt | Original payment method |
| Defective item reported with photo | 1-2 business days (no return needed under $50) | Original payment method |
| Wrong item shipped | 1-2 business days, replacement shipped immediately | Original payment method + free return |
| Order cancelled before shipment | 1-2 business days | Original payment method |
| Store credit requested | Immediate | Store credit (gift card) |

### Non-Returnable Items
- Gift cards, final sale items, perishables, intimate apparel, custom/personalized products
- Clearly marked on product page and in checkout flow

## Marketplace Integration Patterns

### Channel Management Rules
Supported: Amazon (FBA/FBM), Walmart Marketplace, eBay, Google Shopping, TikTok Shop.
- Single source of truth for product data is PIM (never edit directly in marketplace)
- Inventory allocation: reserve 20% of total stock for direct website, distribute remainder
- Pricing: marketplace prices may differ by channel fee (maintain margin parity)
- Order sync: all marketplace orders flow into central OMS within 15 minutes
- Listing compliance: follow each marketplace's content policy (character limits, prohibited claims)

## Quality Gates

### Cannot publish a product unless:
- All required fields populated and validated
- Minimum 3 product images uploaded (primary + lifestyle + detail)
- Price verified against margin floor
- Inventory count confirmed in WMS
- Tax code assigned

### Cannot run a promotion unless:
- Discount tested in staging environment
- Margin impact calculated and approved by Finance
- Inventory allocated for expected demand
- Email/SMS campaign scheduled and linked
- Promotion end date set (no open-ended discounts)

### Cannot fulfill an order unless:
- Payment captured successfully (no auth-only shipments)
- Fraud check passed (Stripe Radar score or manual review for flagged orders)
- Inventory reserved and confirmed in WMS
- Shipping label generated with correct weight and dimensions

## Workflow Rules
- Product data changes must go through PIM approval workflow
- Price changes require Finance sign-off for changes affecting margin by 5%+
- All customer-facing copy must pass brand voice review
- Order exceptions (manual refunds, custom shipping) require manager approval
- Monthly inventory reconciliation between platform, WMS, and accounting

## When Stuck
- Check Shopify order timeline for processing errors on stuck orders
- Review ShipStation logs if tracking numbers are not syncing
- Verify Algolia index sync if products are not appearing in search
- Audit Klaviyo flow triggers if transactional emails are not sending
- Escalate to platform support if webhook deliveries are failing (check event logs)
