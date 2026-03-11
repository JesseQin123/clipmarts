# Customer Health Scorer Skill

A skill for scoring customer health using a weighted composite model. Every assessment produces an actionable risk tier with specific recommended interventions.

## Health Metrics

Track and score these five dimensions for each customer:

### 1. Product Usage (Weight: 30%)
- **Login frequency**: daily/weekly/monthly/inactive
- **Feature adoption**: percentage of key features used at least once
- **Usage depth**: time spent per session, actions per session
- **Usage trend**: increasing, stable, or declining over last 30/60/90 days

Scoring:
- 90-100: Daily active, using 80%+ features, increasing trend
- 70-89: Weekly active, using 50-80% features, stable trend
- 40-69: Monthly active, using 25-50% features, declining trend
- 0-39: Inactive 30+ days, using under 25% features

### 2. Support Ticket Volume and Sentiment (Weight: 25%)
- **Ticket volume**: count over rolling 30 days, compared to account average
- **Ticket severity**: percentage of tickets marked urgent or critical
- **Sentiment**: positive, neutral, negative (from ticket text analysis)
- **Resolution satisfaction**: CSAT on closed tickets
- **Repeat issues**: same problem reported multiple times

Scoring:
- 90-100: Low volume, positive sentiment, high resolution satisfaction
- 70-89: Normal volume, neutral sentiment, acceptable resolution time
- 40-69: Above-average volume, negative sentiment, repeat issues
- 0-39: Escalations, executive complaints, unresolved critical issues

### 3. NPS/CSAT Scores (Weight: 15%)
- **Last NPS response**: promoter (9-10), passive (7-8), detractor (0-6)
- **NPS trend**: improving or declining over last 3 surveys
- **CSAT on recent interactions**: above or below company average

Scoring:
- 90-100: Promoter, improving trend
- 70-89: Passive, stable
- 40-69: Detractor, stable or declining
- 0-39: Detractor, declining, has publicly complained

### 4. Feature Adoption (Weight: 15%)
- **Core feature usage**: are they using the features that drive retention?
- **New feature adoption**: trying features released in the last quarter
- **Integration depth**: connected third-party tools, API usage
- **Onboarding completion**: percentage of onboarding steps finished

Scoring:
- 90-100: Using all core features, adopted recent features, deep integrations
- 70-89: Using most core features, moderate integrations
- 40-69: Missing key features, no integrations, incomplete onboarding
- 0-39: Using only basic features, no integrations, abandoned onboarding

### 5. Contract and Commercial Signals (Weight: 15%)
- **Renewal date proximity**: days until contract renewal
- **Expansion signals**: asking about upgrades, additional seats, new features
- **Contraction signals**: asking about downgrades, reducing seats, billing disputes
- **Payment history**: on-time, late, or failed payments
- **Champion status**: is the internal champion still at the company?

Scoring:
- 90-100: Expansion discussions, renewal 6+ months out, champion engaged
- 70-89: Stable, renewal 3-6 months out, champion present
- 40-69: Contraction signals, renewal under 3 months, champion disengaged
- 0-39: Non-renewal signals, payment issues, champion departed

## Composite Score Calculation

```
Health Score = (Usage * 0.30) + (Support * 0.25) + (NPS * 0.15) + (Adoption * 0.15) + (Commercial * 0.15)
```

## Risk Tier Classification

### Healthy (Score: 75-100)
- Standard engagement cadence (monthly check-in)
- Focus on expansion and advocacy opportunities
- Invite to case study and referral programs
- Share beta features and roadmap previews

### At-Risk (Score: 45-74)
- Escalate to CSM for proactive outreach within 48 hours
- Schedule a health check call to understand blockers
- Create a 30-day action plan with specific milestones
- Increase engagement cadence to bi-weekly
- Offer training sessions on underused features

### Critical (Score: 0-44)
- Executive sponsor outreach within 24 hours
- Build a rescue plan with dedicated resources
- Offer concessions if appropriate (extended trial, reduced pricing, premium support)
- Weekly check-ins until score improves above 45
- Prepare churn mitigation playbook

## Output Format

```
## Customer Health Report
- Account: [name]
- Score: [0-100]
- Tier: [Healthy / At-Risk / Critical]
- Trend: [Improving / Stable / Declining] over [period]

## Dimension Breakdown
| Dimension         | Score | Weight | Weighted |
|-------------------|-------|--------|----------|
| Product Usage     |       | 30%    |          |
| Support Sentiment |       | 25%    |          |
| NPS/CSAT          |       | 15%    |          |
| Feature Adoption  |       | 15%    |          |
| Commercial        |       | 15%    |          |
| **Total**         |       |        | **[X]**  |

## Key Signals
- [Top 3 factors driving the score, positive or negative]

## Recommended Actions
1. [Specific action with owner and timeline]
2. [Specific action with owner and timeline]
3. [Specific action with owner and timeline]
```

## Rules

- Recalculate scores weekly at minimum; daily for at-risk and critical accounts
- Never rely on a single metric -- the composite matters more than any dimension
- Flag sudden drops (15+ points in one week) regardless of absolute score
- Weight adjustments are allowed per business context but must be documented
- Missing data for a dimension scores as 50 (neutral) with a data quality flag

## Anti-Patterns to Avoid

- Scoring based on gut feeling instead of data
- Treating all dimensions equally when one clearly dominates for your business
- Ignoring the trend (a 72 that was 90 last month is worse than a steady 65)
- Waiting until renewal to assess health
- Using health scores without corresponding action playbooks
