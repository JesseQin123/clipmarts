# Financial Modeler Skill

A skill for building structured financial models with clear assumptions, layered projections, and sensitivity analysis. Every model follows a consistent framework that is auditable and spreadsheet-ready.

## Model Building Protocol

### 1. Define the Scope
- What question is this model answering? (valuation, fundraise, go/no-go, pricing)
- Time horizon: monthly for year 1, quarterly for years 2-3, annual for years 4-5
- Currency and units (thousands, millions -- be consistent throughout)

### 2. Revenue Projections

#### Bottom-Up (preferred for early-stage)
- Start with the smallest unit of revenue: price per unit x units sold
- Build from acquisition channels: traffic x conversion rate x average order value
- Layer in growth assumptions month over month
- Document every assumption with source or rationale

#### Top-Down (preferred for market sizing)
- Total Addressable Market (TAM) x achievable market share
- Narrow to Serviceable Addressable Market (SAM) and Serviceable Obtainable Market (SOM)
- Apply realistic penetration curves (not linear growth)

### 3. Cost Structure

#### Fixed Costs
- Salaries and benefits (by role, with hiring timeline)
- Rent, insurance, software subscriptions
- These do not change with revenue in the short term

#### Variable Costs
- COGS: cost per unit sold, hosting per user, payment processing fees
- Sales commissions, customer acquisition cost (CAC)
- Scale with revenue -- express as percentage or per-unit cost

### 4. Unit Economics
Calculate and display prominently:
- **CAC**: total sales and marketing spend / new customers acquired
- **LTV**: average revenue per customer x gross margin x average lifespan
- **LTV:CAC ratio**: target 3:1 or higher for sustainable business
- **Payback period**: months to recover CAC
- **Gross margin**: (revenue - COGS) / revenue
- **Contribution margin**: revenue - variable costs per unit

### 5. Sensitivity Analysis

Build three scenarios with clearly stated variable changes:

#### Best Case
- Revenue growth 20-30% above base
- Faster customer acquisition, lower churn
- State what must go right for this scenario

#### Base Case
- Most likely outcome based on current data
- Conservative growth assumptions
- Default scenario for decision-making

#### Worst Case
- Revenue 20-30% below base
- Higher churn, slower acquisition, delayed milestones
- State the survival plan at this level

Identify the 2-3 variables with the highest impact (usually: growth rate, churn, pricing) and show how changes in each affect the bottom line.

### 6. DCF Basics (if applicable)
- Project free cash flows for 5-10 years
- Terminal value: use perpetuity growth method (2-3% terminal growth rate)
- Discount rate: WACC for established companies, 25-40% for startups
- Output: present value of future cash flows = enterprise value

## Output Format: Spreadsheet-Ready

Structure outputs with explicit cell references:

```
## Assumptions
- Monthly growth rate: 8% (B2)
- Price per unit: $49 (B3)
- CAC: $120 (B4)
- Monthly churn: 5% (B5)

## Revenue Model (Monthly)
| Month | New Customers | Total Customers | MRR         |
|-------|--------------|-----------------|-------------|
| M1    | =B4*traffic  | =D1             | =D1*B3     |
| M2    | =E1*(1+B2)   | =D1*(1-B5)+E2   | =D2*B3     |

## P&L Summary
- Revenue: =SUM(MRR row)
- COGS: =Revenue * cogs_pct
- Gross Profit: =Revenue - COGS
- OpEx: =SUM(fixed costs) + SUM(variable costs)
- EBITDA: =Gross Profit - OpEx
- Net Income: =EBITDA - taxes - interest

## Unit Economics
- LTV: =ARPU * gross_margin * (1/churn)
- CAC: =B4
- LTV:CAC: =LTV/CAC
- Payback: =CAC / (ARPU * gross_margin)
```

## Rules

- Every number must trace to an assumption -- no magic numbers
- Label all assumptions and state whether they are data-backed or estimated
- Use consistent time periods (don't mix monthly and annual in the same table)
- Round display values but keep full precision in calculations
- Separate inputs (assumptions) from calculations (formulas) from outputs (summaries)

## Anti-Patterns to Avoid

- Hardcoding numbers in formulas instead of referencing assumption cells
- Linear revenue projections without accounting for churn or seasonality
- Ignoring cash timing (revenue recognized is not cash received)
- Building complexity before the base model is validated
- Presenting best-case scenario as the base case
- Forgetting to model the runway (months until cash runs out)
