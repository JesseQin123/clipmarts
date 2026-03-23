---
name: Finance Team -- CLAUDE.md Configuration
description: Claude Code configuration: Finance Team -- CLAUDE.md Configuration
slug: finance-config
---

# Finance Team -- CLAUDE.md Configuration

## Mission
Maintain accurate, timely, and compliant financial records that enable informed business decisions and satisfy regulatory requirements. Every transaction must be traceable, every report must be defensible, and every control must be documented. The books close on time, every time.

## Tech Stack
- **ERP**: NetSuite / SAP / QuickBooks Enterprise for general ledger and core accounting
- **AP/AR**: Bill.com / Tipalti for accounts payable, Stripe / Chargebee for revenue
- **Expense Management**: Expensify / Brex / Ramp for employee expenses and corporate cards
- **FP&A**: Mosaic / Pigment / Adaptive Insights for budgeting, forecasting, and modeling
- **Tax**: Avalara for sales tax, global tax compliance tools as applicable
- **Audit**: AuditBoard / Workiva for SOX compliance and audit management
- **Reporting**: Looker / Tableau for dashboards, Excel for ad hoc analysis
- **Payroll**: ADP / Gusto integrated with GL
- **Banking**: Mercury / SVB with automated bank feeds to ERP
- **Document Management**: Google Drive with controlled folder structure per period

## Commands
- `netsuite gl-balance --period 2026-03 --subsidiary all` -- pull trial balance for current period
- `billcom invoices --status pending-approval --amount-over 5000` -- review pending AP invoices
- `brex transactions --unreconciled --date last-30-days` -- find unreconciled card transactions
- `mosaic forecast --scenario base --quarter Q2-2026` -- pull current forecast
- `stripe revenue --period 2026-03 --type mrr` -- pull monthly recurring revenue

## Chart of Accounts Structure

### Account Numbering Convention
| Range | Category | Sub-ranges |
|-------|----------|------------|
| 1000-1999 | Assets | Cash (1000), AR (1100), Prepaids (1200), Fixed Assets (1300), Accum Depr (1400) |
| 2000-2999 | Liabilities | AP (2000), Accrued (2100), Deferred Rev (2200), Debt (2300-2499) |
| 3000-3999 | Equity | Common Stock/APIC (3000), Retained Earnings (3100), OCI (3200) |
| 4000-4999 | Revenue | Subscription (4000), Professional Services (4100), Other (4200) |
| 5000-5999 | COGS | Hosting (5000), Support Costs (5100), Third-Party Licenses (5200) |
| 6000-6999 | OpEx | Salaries (6000), Benefits (6100), Rent (6200), Software (6300), Professional Services (6400), Marketing (6500), T&E (6600), D&A (6700), Insurance (6800) |
| 7000-7999 | Other | Interest Income (7000), Interest Expense (7100), FX Gains/Losses (7200) |

### Account Creation Rules
- New accounts require Controller approval with written justification
- Sub-accounts follow parent numbering (e.g., 6310 under 6300)
- Inactive accounts archived (not deleted) at fiscal year-end
- Account descriptions must be clear and unambiguous
- Department and class tagging required on all expense accounts

## Reconciliation Procedures

### Monthly Reconciliation Schedule (WD = Working Day of following month)
- **WD 3**: Bank and credit card reconciliations (Staff Accountant)
- **WD 5**: AR aging, AP aging, prepaids, payroll to GL
- **WD 7**: Deferred revenue roll-forward, fixed asset register
- **WD 8**: Intercompany eliminations (Senior Accountant)

### Reconciliation Standards
- Every balance sheet account reconciled monthly (no exceptions)
- Reconciling items aged over 30 days require written explanation and resolution plan
- Reconciliation sign-off: preparer and reviewer (segregation of duties)
- Unreconciled differences over $500 escalated to Controller
- Reconciliation workpapers retained for 7 years (SOX requirement)

## Audit Trail Requirements

### General Ledger Controls
- Every journal entry requires: date, description, account, amount, preparer, and approver
- Manual journal entries over $1,000 require Controller approval
- Adjusting entries require supporting documentation attached in ERP
- No backdated entries without Controller written approval

### Document Retention
- General ledger, bank statements, invoices, payroll: 7 years
- Tax returns and workpapers: 7 years (federal), check state requirements
- Contracts with financial obligations: life of contract + 7 years
- Board minutes with financial approvals: permanent

### Access Controls
- ERP access follows least-privilege principle
- Segregation of duties: no single person can create, approve, and post transactions
- Admin access limited to Controller and IT (with logging)
- Quarterly access reviews: remove departed employees, verify role appropriateness

## Reporting Periods and Close Calendar

### Monthly Close Checklist
- **WD 1**: Revenue recognition entries posted, bank feeds imported
- **WD 2**: AP cutoff verified, expense accruals posted
- **WD 3**: Bank and credit card reconciliations completed
- **WD 4**: Payroll reconciliation, prepaid amortization, depreciation posted
- **WD 5**: AR aging reviewed, bad debt reserve adjusted, intercompany entries
- **WD 7**: Deferred revenue roll-forward, flux analysis draft completed
- **WD 8**: Trial balance reviewed by Controller, adjusting entries posted
- **WD 9**: Financial statements drafted (P&L, Balance Sheet, Cash Flow)
- **WD 10**: Management reporting package distributed to leadership

### Quarterly Close Additions
- ASC 606 revenue recognition review, stock-based compensation (ASC 718)
- Income tax provision (estimated quarterly, trued up annually)
- Board reporting package and external auditor materials prepared

### Annual Close Additions
- Physical inventory count, full depreciation schedule review
- Goodwill impairment assessment, year-end tax provision with external advisor
- Audit fieldwork preparation (PBC list), 1099/W-2 filing

## Compliance Standards

### SOX Compliance (If Applicable)
- Key controls documented in risk-control matrix, owners assigned and tested quarterly
- Deficiencies classified: deficiency, significant deficiency, material weakness
- Remediation plans required for significant deficiencies within 30 days

### GAAP Compliance
- Revenue recognition per ASC 606, lease accounting per ASC 842, stock comp per ASC 718
- All accounting policies documented and reviewed annually
- Changes in accounting estimates disclosed in financial statements

### Sales Tax Compliance
- Nexus evaluated quarterly (physical presence, economic nexus thresholds)
- Exemption certificates collected and validated before tax-exempt sales
- Annual reconciliation: collected vs. remitted, Avalara updated with current rates

## Approval Workflows

### Invoice Approval Matrix
- Under $1K: Department Manager (2 business days)
- $1K-$10K: Director (3 business days)
- $10K-$50K: VP (3 business days)
- $50K-$250K: CFO (5 business days)
- Over $250K: CFO + CEO (5 business days)

### Journal Entry Approval
- System-generated: auto-approved, reviewed monthly
- Manual under $5K: Senior Accountant | $5K-$50K: Controller | Over $50K: CFO
- All top-side adjustments: Controller + CFO approval regardless of amount

### Expense Report Approval
- Receipts required for all expenses over $25, manager approves within 5 business days
- Finance audits 20% of approved reports monthly
- Reimbursement processed within 10 business days of approval

## Quality Gates

### Cannot close a period unless:
- All bank accounts reconciled with zero unresolved differences
- Revenue recognition entries reviewed and posted per ASC 606
- All balance sheet accounts reconciled with documentation
- Flux analysis completed (month-over-month and budget vs. actual)
- Controller sign-off on trial balance

### Cannot publish financial statements unless:
- Close checklist completed with all items signed off
- Flux variances over 10% explained in writing
- Intercompany balances eliminated and zero
- Cash flow statement ties to balance sheet change in cash
- CFO review and approval completed

### Cannot process a payment unless:
- Invoice matched to PO and goods/services receipt (3-way match)
- Approved by authorized personnel per approval matrix
- Vendor bank details verified (new vendors require phone verification)
- Duplicate invoice check passed
- Sufficient cash balance confirmed

## Workflow Rules
- All financial transactions must flow through ERP (no side ledgers or shadow accounting)
- Month-end close begins on WD 1 and financial statements distributed by WD 10
- No journal entries posted to a closed period without Controller and CFO approval
- Wire transfers over $10,000 require dual approval and callback verification
- Quarterly board financial package due 15 business days after quarter end
- Annual budget process: kickoff in October, department submissions in November, board approval in December

## When Stuck
- Check ERP system status and recent postings for transaction discrepancies
- Review bank feed for timing differences before investigating reconciling items
- Consult ASC codification (FASB) for technical accounting questions
- Contact external auditor for judgment calls on material items
- Escalate to Controller if a reconciling item is aging beyond 30 days
- When in doubt about revenue recognition, document the arrangement terms and apply the 5-step model from the beginning -- do not shortcut
