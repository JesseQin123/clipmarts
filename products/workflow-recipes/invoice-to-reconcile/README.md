# Invoice-to-Reconcile Workflow

A complete accounts payable automation from invoice receipt through bank reconciliation and reporting. Handles data extraction, validation, approval routing, payment scheduling, execution, and financial reporting.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Invoice Receipt** | Log incoming invoices from email, portal, or API; dedup check |
| **Data Extraction** | OCR + LLM extraction of vendor, line items, amounts, dates |
| **Validation** | PO matching, duplicate check, tax verification, vendor lookup |
| **Approval Routing** | Route by amount: manager < $1K, finance < $10K, CFO above |
| **Payment Scheduling** | Optimize for early-pay discounts, batch by day |
| **Payment Execution** | Process via ACH/wire/check, send remittance advice |
| **Bank Reconciliation** | Auto-match payments to bank transactions via Plaid |
| **Reporting** | Update AP aging, cash flow, vendor spend reports |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r invoice-to-reconcile/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - QuickBooks (invoices, payments, accounting)
   - Plaid (bank feed for reconciliation)
   - Google Sheets (financial reports and models)
   - Gmail (invoice receipt, notifications)
   - Slack (approval notifications)

3. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## AP Processing Flow

```
Invoice Received --> Extract Data --> Validate --> Route for Approval
                                                        |
                                         [Approved] --> Schedule Payment
                                                        |
                                          [Due Date] --> Execute Payment
                                                        |
                                                   Reconcile with Bank
                                                        |
                                                   Update Reports
```

## Customization

- **Approval thresholds**: Adjust `approval-routing.config.approval_rules` amounts
- **Extraction confidence**: Change `data-extraction.config.confidence_threshold`
- **Payment optimization**: Modify `payment-scheduling.config.optimize_for`
- **Reconciliation window**: Update `bank-reconciliation.config.reconcile_window_days`
- **Report types**: Edit `reporting.config.reports` list

## Best Used With

- Finance MCP Bundle (QuickBooks, Plaid, Google Sheets)
- Document Parser skill (for complex invoice formats)
- Data Analyst skill (for spend analysis and anomaly detection)
