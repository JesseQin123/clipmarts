---
schema: agentcompanies/v1
kind: company
slug: legal-ops-center
name: Legal Ops Center
description: AI legal ops with contract review, clause extraction, compliance checking, case research, deadline and billing management
agents: [contract-reviewer, clause-extractor, compliance-checker, case-researcher, deadline-tracker, billing-tracker, legal-manager]
---

# Legal Ops Center Template

A complete 7-agent legal operations team for Paperclip. Automates contract review, clause extraction, compliance auditing, legal research, deadline tracking, and billing management.

## What's Included

```
company.yaml                    # Main org config with all 7 agents
agents/
  contract-reviewer.md          # Risk assessment and redline generation
  clause-extractor.md           # Clause parsing and classification
  compliance-checker.md         # Regulatory and policy compliance
  case-researcher.md            # Case law and precedent research
  deadline-tracker.md           # Filing and contractual deadline management
  billing-tracker.md            # Time tracking and invoice generation
  legal-manager.md              # Oversight, approval, and matter management
workflows/
  contract-review.yaml          # End-to-end contract review pipeline
  compliance-audit.yaml         # Monthly compliance sweep
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r legal-ops-center/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. (Optional) Configure legal database access in `case-researcher` agent settings.

4. Upload your first contract for review:
   ```bash
   paperclip run contract-reviewer review-contract --input contract.pdf
   ```

## Agent Pipeline

```
contract-reviewer -----> compliance-checker -----> legal-manager
       |                        ^                       ^
clause-extractor ---------------+                       |
       |                                                |
deadline-tracker                                        |
                                                        |
case-researcher ----------------------------------------+
                                                        |
billing-tracker ----------------------------------------+
```

## Customization

- **Compliance frameworks**: Add or remove frameworks in `compliance-checker` config
- **Deadline warnings**: Adjust `deadline-tracker` warning_days schedule
- **Billing increments**: Change `billing-tracker` billing_increment setting
- **Risk thresholds**: Modify `contract-reviewer` risk level definitions

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- Legal database API credentials for case research (optional)
- Calendar integration for deadline tracking (optional)
