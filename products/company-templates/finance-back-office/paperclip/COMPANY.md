---
schema: agentcompanies/v1
kind: company
slug: finance-back-office
name: Finance Back Office
description: Finance automation with invoicing, expenses, reconciliation, tax prep, cash flow forecasting, audit trails, payroll, and budgeting
agents: [invoice-processor, expense-categorizer, reconciliation-agent, tax-preparer, cash-flow-forecaster, audit-trail-logger, payroll-calculator, budget-tracker, finance-manager]
---

# Finance Back Office Template

A complete 9-agent finance operations team for Paperclip. Automates invoicing, expense management, bank reconciliation, tax preparation, cash flow forecasting, audit trails, payroll, and budget tracking.

## What's Included

```
company.yaml                    # Main org config with all 9 agents
agents/
  invoice-processor.md          # Invoice parsing, validation, and routing
  expense-categorizer.md        # Expense classification and policy enforcement
  reconciliation-agent.md       # Bank statement reconciliation
  tax-preparer.md               # Tax calculation and filing preparation
  cash-flow-forecaster.md       # 13-week rolling cash flow projections
  audit-trail-logger.md         # Immutable financial audit trails
  payroll-calculator.md         # Semi-monthly payroll computation
  budget-tracker.md             # Budget vs. actuals and variance analysis
  finance-manager.md            # Financial oversight and payment approval
workflows/
  month-end-close.yaml          # Automated month-end close process
  invoice-cycle.yaml            # Invoice receipt through payment scheduling
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r finance-back-office/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. Configure bank connections in `reconciliation-agent` settings.

4. Process your first invoice:
   ```bash
   paperclip run invoice-processor process-invoice --input invoice.pdf
   ```

## Agent Pipeline

```
invoice-processor --> expense-categorizer --> budget-tracker
        |                    |                     |
        +-----> reconciliation-agent               |
        |                    |                     |
        |            tax-preparer                  |
        |                    |                     |
        +-----> cash-flow-forecaster               |
        |                                          |
payroll-calculator --------------------------------+
        |                                          |
audit-trail-logger                          finance-manager
```

## Customization

- **Approval thresholds**: Adjust `invoice-processor` approval_rules
- **Expense categories**: Modify `expense-categorizer` categories and GL codes
- **Bank accounts**: Update `reconciliation-agent` accounts config
- **Pay frequency**: Change `payroll-calculator` pay_frequency setting
- **Forecast scenarios**: Tune `cash-flow-forecaster` scenario parameters

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- Bank API access for automated reconciliation (optional)
- Payroll provider integration (optional)
