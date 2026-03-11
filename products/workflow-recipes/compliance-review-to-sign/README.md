# Compliance-Review-to-Sign Workflow

A complete legal document lifecycle automation from intake through clause extraction, risk assessment, redlining, negotiation, approval, e-signature, and filing. Built for legal departments, contract managers, and compliance teams.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Document Intake** | Classify document type (NDA, MSA, SOW), extract parties, set SLA priority |
| **Clause Extraction** | Parse and categorize all clauses, compare against template library |
| **Risk Assessment** | Score financial, IP, compliance, and operational risk with red flag detection |
| **Redline Suggestions** | Generate track-changes markup with alternative language from playbook |
| **Negotiation Tracking** | Version-control rounds, track concessions, detect deadlocks |
| **Approval Routing** | Sequential approval chain based on contract value and risk level |
| **E-Signature** | Orchestrate signing order via DocuSign with authentication and reminders |
| **Filing** | Archive in CLM, set key date reminders, extract and track obligations |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r compliance-review-to-sign/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - CLM System (Ironclad, Icertis, or Agiloft)
   - E-Signature Platform (DocuSign, Adobe Sign, or HelloSign)
   - Email (for document intake and notifications)
   - Slack (team notifications)
   - Calendar (key date reminders)

3. Prepare your legal resources:
   - Upload clause library to `/legal/clause-library/`
   - Configure negotiation playbook at `/legal/negotiation-playbook/`
   - Set up approval matrix with correct signers

4. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Legal Review Flow

```
Document Intake --> Clause Extraction --> Risk Assessment --> Redline Suggestions
                                                                    |
                                                          Negotiation Tracking
                                                              /           \
                                                    [Resolved]         [Deadlock]
                                                        |                  |
                                                 Approval Routing      Escalate
                                                        |
                                                   E-Signature
                                                    /        \
                                             [Signed]     [Declined]
                                                |              |
                                             Filing     Re-negotiate
```

## Customization

- **Document types**: Add classification types in `document-intake.config.classification_types`
- **Key clauses**: Modify `clause-extraction.config.key_clauses` for your industry
- **Risk red flags**: Update `risk-assessment.config.red_flags` for your risk tolerance
- **Redline strategy**: Change `redline-suggestions.config.redline_strategy` (aggressive, balanced, conservative)
- **Approval matrix**: Edit `approval-routing.config.approval_matrix` for your authorization levels
- **E-sign platform**: Switch `e-signature.config.e_sign_platform` to your provider
- **CLM system**: Update `filing.config.clm_system` for your contract management tool
- **Max negotiation rounds**: Adjust `negotiation-tracking.config.max_rounds`
- **Retention period**: Change `config.retention_years` per your compliance requirements

## Expected Outputs

- Classified document with extracted parties and key dates
- Structured clause breakdown with template comparison
- Risk assessment report with overall score and red flags
- Redlined document in track-changes format with alternative language
- Complete negotiation history with version comparisons
- Approval audit trail with timestamps and decisions
- Fully executed (e-signed) document in PDF/A format
- Filed contract with obligation tracking and key date reminders

## Best Used With

- Legal MCP Bundle (CLM, e-sign, document management)
- Contract Analysis Agent skill (for deep clause interpretation)
- Compliance Monitoring Agent skill (for ongoing obligation tracking)
