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
```
1000-1999  Assets
  1000-1099  Cash and Cash Equivalents
  1100-1199  Accounts Receivable
  1200-1299  Prepaid Expenses
  1300-1399  Fixed Assets
  1400-1499  Accumulated Depreciation
  1500-1599  Other Assets

2000-2999  Liabilities
  2000-2099  Accounts Payable
  2100-2199  Accrued Liabilities
  2200-2299  Deferred Revenue
  2300-2399  Current Portion of Long-Term Debt
  2400-2499  Long-Term Debt
  2500-2599  Other Liabilities

3000-3999  Equity
  3000-3099  Common Stock and APIC
  3100-3199  Retained Earnings
  3200-3299  Other Comprehensive Income

4000-4999  Revenue
  4000-4099  Subscription Revenue
  4100-4199  Professional Services Revenue
  4200-4299  Other Revenue

5000-5999  Cost of Goods Sold
  5000-5099  Hosting and Infrastructure
  5100-5199  Customer Support Costs
  5200-5299  Third-Party Licenses (COGS)

6000-6999  Operating Expenses
  6000-6099  Salaries and Wages
  6100-6199  Benefits and Payroll Taxes
  6200-6299  Rent and Facilities
  6300-6399  Software and Subscriptions
  6400-6499  Professional Services (Legal, Accounting)
  6500-6599  Marketing and Advertising
  6600-6699  Travel and Entertainment
  6700-6799  Depreciation and Amortization
  6800-6899  Insurance
  6900-6999  Other Operating Expenses

7000-7999  Other Income/Expense
  7000-7099  Interest Income
  7100-7199  Interest Expense
  7200-7299  Foreign Exchange Gains/Losses
```

### Account Creation Rules
- New accounts require Controller approval with written justification
- Sub-accounts follow parent numbering (e.g., 6310 under 6300)
- Inactive accounts archived (not deleted) at fiscal year-end
- Account descriptions must be clear and unambiguous
- Department and class tagging required on all expense accounts

## Reconciliation Procedures

### Monthly Reconciliation Schedule
| Reconciliation | Owner | Due Date | Frequency |
|---------------|-------|----------|-----------|
| Bank reconciliation (all accounts) | Staff Accountant | WD 3 | Monthly |
| Credit card reconciliation | Staff Accountant | WD 3 | Monthly |
| Accounts receivable aging | AR Specialist | WD 5 | Monthly |
| Accounts payable aging | AP Specialist | WD 5 | Monthly |
| Deferred revenue roll-forward | Revenue Accountant | WD 7 | Monthly |
| Prepaid expense amortization | Staff Accountant | WD 5 | Monthly |
| Fixed asset register | Staff Accountant | WD 7 | Monthly |
| Intercompany eliminations | Senior Accountant | WD 8 | Monthly |
| Payroll reconciliation to GL | Payroll / Accounting | WD 5 | Monthly |

*WD = Working Day of the following month*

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
