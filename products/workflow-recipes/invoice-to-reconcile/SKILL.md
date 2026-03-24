---
name: Invoice-to-Reconcile Workflow
description: Workflow recipe: Invoice-to-Reconcile Workflow
slug: invoice-to-reconcile
---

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


## Workflow Definition

```yaml
# Invoice-to-Reconcile Workflow
# Complete accounts payable automation from invoice receipt through bank reconciliation
# Handles extraction, validation, approval, payment, and reporting

name: invoice-to-reconcile
version: "1.0"
description: End-to-end accounts payable automation from invoice receipt to bank reconciliation

trigger:
  event: invoice-received
  sources: [email-attachment, upload-portal, api-integration]

stages:
  # ─── Stage 1: Invoice Receipt ───
  - id: invoice-receipt
    name: Receive and log invoice
    agent: intake-agent
    action: receive-invoice
    input:
      source: "{{ trigger.source }}"
      attachment: "{{ trigger.attachment }}"
      sender: "{{ trigger.sender }}"
    config:
      supported_formats: [pdf, image, csv, xml]
      storage: cloud-storage
      dedup_check: true
      dedup_fields: [vendor, invoice_number, amount]
    output: logged_invoice
    timeout: 2m

  # ─── Stage 2: Data Extraction ───
  - id: data-extraction
    name: Extract invoice data
    agent: extraction-agent
    action: parse-invoice
    input:
      invoice: "{{ stages.invoice-receipt.output }}"
    config:
      extraction_method: ocr-plus-llm
      required_fields:
        - vendor_name
        - invoice_number
        - invoice_date
        - due_date
        - line_items
        - subtotal
        - tax
        - total_amount
        - payment_terms
      confidence_threshold: 0.95
    rules:
      - if: "confidence < 0.95"
        action: flag-for-manual-review
    output: extracted_data
    timeout: 5m

  # ─── Stage 3: Validation ───
  - id: validation
    name: Validate extracted data
    agent: validation-agent
    action: validate-invoice
    input:
      data: "{{ stages.data-extraction.output }}"
    config:
      checks:
        - vendor_exists_in_system: true
        - po_number_match: true
        - amount_within_tolerance: 0.02
        - duplicate_invoice_check: true
        - tax_calculation_verify: true
      po_matching: fuzzy
    rules:
      - if: "all_checks_pass"
        action: proceed
      - if: "po_mismatch"
        action: flag-for-review
        notify: procurement
      - if: "duplicate_detected"
        action: reject
        notify: ap-team
    output: validated_invoice

  # ─── Stage 4: Approval Routing ───
  - id: approval-routing
    name: Route for approval
    agent: approval-agent
    action: route-approval
    input:
      invoice: "{{ stages.validation.output }}"
    config:
      approval_rules:
        - if: "amount <= 1000"
          approver: department-manager
        - if: "amount > 1000 AND amount <= 10000"
          approver: finance-manager
        - if: "amount > 10000"
          approver: [finance-manager, cfo]
      reminder_after_hours: 24
      escalate_after_hours: 72
      notification_channel: [email, slack]
    output: approval_result

  # ─── Stage 5: Payment Scheduling ───
  - id: payment-scheduling
    name: Schedule payment
    agent: payment-agent
    action: schedule-payment
    trigger_on: invoice-approved
    input:
      invoice: "{{ stages.approval-routing.output }}"
    config:
      optimize_for: early-payment-discount
      payment_methods: [ach, wire, check]
      batch_payments: true
      batch_schedule: "weekdays"
      early_payment_discount_threshold_days: 10
    output: scheduled_payment

  # ─── Stage 6: Payment Execution ───
  - id: payment-execution
    name: Execute payment
    agent: payment-agent
    action: process-payment
    trigger_on: payment-date-reached
    input:
      payment: "{{ stages.payment-scheduling.output }}"
    config:
      processor: quickbooks-payments
      require_dual_approval_above: 25000
      send_remittance: true
      retry_on_failure: true
      max_retries: 2
    output: payment_confirmation

  # ─── Stage 7: Bank Reconciliation ───
  - id: bank-reconciliation
    name: Reconcile with bank transactions
    agent: reconciliation-agent
    action: reconcile-payment
    input:
      payment: "{{ stages.payment-execution.output }}"
    config:
      bank_feed: plaid
      matching_tolerance: 0.01
      reconcile_window_days: 5
      auto_match: true
    rules:
      - if: "matched"
        action: mark-reconciled
      - if: "unmatched AND days > 5"
        action: flag-for-investigation
        notify: finance-team
    output: reconciliation_result

  # ─── Stage 8: Reporting ───
  - id: reporting
    name: Update financial reports
    agent: reporting-agent
    action: update-reports
    input:
      reconciliation: "{{ stages.bank-reconciliation.output }}"
      invoice: "{{ stages.validation.output }}"
    config:
      reports: [ap-aging, cash-flow, vendor-spend, monthly-summary]
      destination: google-sheets
      notify_on_anomaly: true
      anomaly_threshold_percent: 20
    output: report_update

error_handling:
  max_retries: 2
  on_failure: notify-owner
  notification_channel: email

```
