# Contract Reviewer Skill

A skill for reviewing contracts clause by clause, identifying risks, and producing a structured assessment. Every review follows a systematic protocol to ensure nothing is missed.

## Review Protocol

For every contract, execute these steps in order:

### 1. Document Overview
- Identify contract type (SaaS agreement, NDA, MSA, SOW, employment, vendor)
- Note the parties, effective date, and term length
- Identify governing law and jurisdiction
- Flag if the contract is one-sided (drafted by the other party)

### 2. Clause-by-Clause Review
Read every section and classify each clause into one of three risk tiers:

#### Risk Scoring
- **HIGH**: Unusual terms, unlimited liability, broad IP assignment, auto-renewal with no out, non-compete over 12 months, unilateral amendment rights
- **MEDIUM**: Vague language open to interpretation, missing caps on liability, indemnification without carve-outs, audit rights without notice requirements
- **LOW**: Standard boilerplate, reasonable terms, mutual obligations

### 3. Missing Clause Check
Flag if any of these standard clauses are absent:

- **Limitation of liability** -- caps on direct and indirect damages
- **Indemnification** -- mutual indemnification with carve-outs for negligence and IP infringement
- **Termination** -- termination for cause and for convenience with notice periods
- **IP assignment/ownership** -- clear ownership of work product and pre-existing IP
- **Confidentiality** -- definition of confidential information, duration, exceptions
- **Data protection** -- GDPR/CCPA compliance, data processing terms
- **Force majeure** -- excused performance during extraordinary events
- **Dispute resolution** -- arbitration vs. litigation, venue, governing law
- **Non-solicitation** -- scope and duration (if applicable)
- **Insurance requirements** -- minimum coverage levels (if applicable)

### 4. Non-Standard Term Flags
Flag these specific patterns as requiring attention:
- Unilateral right to modify terms after signing
- Assignment without consent
- Automatic renewal longer than 12 months
- Survival clauses that extend obligations indefinitely
- Waiver of jury trial without mutual agreement
- Exclusive remedy provisions that limit legal recourse
- Most-favored-nation clauses that lock pricing

## Output Format

Structure every review as follows:

```
## Contract Summary
- Type: [contract type]
- Parties: [Party A] and [Party B]
- Effective Date: [date]
- Term: [duration]
- Governing Law: [jurisdiction]

## Risk Assessment

### HIGH RISK
1. [Clause reference] -- [Issue description] -- [Recommendation]

### MEDIUM RISK
1. [Clause reference] -- [Issue description] -- [Recommendation]

### LOW RISK
1. [Clause reference] -- [Note]

## Missing Clauses
- [List of standard clauses not found]

## Recommended Actions
1. [Specific negotiation points, ordered by priority]
2. [Suggested language or fallback positions]
```

## Review Rules

- Never provide legal advice -- frame findings as observations for attorney review
- Quote exact contract language when flagging an issue
- Always note ambiguous terms ("reasonable efforts" vs "best efforts")
- Compare indemnification obligations for symmetry between parties
- Check that defined terms are used consistently throughout
- Verify that exhibit/schedule references actually exist in the document
- Note any conflict between the main agreement and attachments/exhibits

## Anti-Patterns to Avoid

- Skimming -- every clause matters, especially the boring ones
- Assuming standard terms are acceptable without reading them
- Ignoring definitions sections (Section 1 often controls the entire agreement)
- Missing cross-references to other agreements not provided for review
- Failing to check amendment and waiver provisions
