---
name: Compliance-Review-to-Sign Workflow
description: Workflow recipe: Compliance-Review-to-Sign Workflow
slug: compliance-review-to-sign
---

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


## Workflow Definition

```yaml
# Compliance-Review-to-Sign Workflow
# End-to-end legal document review from intake through e-signature and filing
# Handles clause extraction, risk assessment, redlines, negotiation, and compliance

name: compliance-review-to-sign
version: "1.0"
description: Automate legal document review from intake through redlining, negotiation, approval, and e-signature
industry: legal

triggers:
  - type: manual
    label: Submit document for review
  - type: webhook
    source: email
    event: contract-received
  - type: webhook
    source: clm-system
    event: new-document-uploaded

config:
  supported_formats: [pdf, docx, doc]
  retention_years: 10
  jurisdiction: US
  confidentiality_level: restricted

stages:
  # --- Stage 1: Document Intake ---
  - id: document-intake
    name: Receive and classify incoming document
    agent: intake-agent
    skill: document-classifier
    action: intake-document
    input:
      source: "{{ trigger.source }}"
      document: "{{ trigger.document }}"
      metadata: "{{ trigger.metadata }}"
    config:
      classification_types:
        - nda
        - msa
        - sow
        - saas-agreement
        - employment-agreement
        - vendor-agreement
        - amendment
        - addendum
      ocr_enabled: true
      language_detection: true
      duplicate_check: true
      extract_parties: true
      extract_dates: true
      priority_rules:
        - if_type: nda
          priority: high
          sla_hours: 24
        - if_type: msa
          priority: high
          sla_hours: 72
        - if_type: sow
          priority: medium
          sla_hours: 120
    output: classified_document
    timeout: 10m

  # --- Stage 2: Clause Extraction ---
  - id: clause-extraction
    name: Extract and categorize all clauses
    agent: extraction-agent
    skill: clause-parser
    action: extract-clauses
    input:
      document: "{{ stages.document-intake.output }}"
    config:
      key_clauses:
        - indemnification
        - limitation-of-liability
        - termination
        - confidentiality
        - ip-ownership
        - data-protection
        - governing-law
        - dispute-resolution
        - warranty
        - force-majeure
        - non-compete
        - assignment
        - payment-terms
        - sla-guarantees
      extract_definitions: true
      extract_exhibits: true
      cross_reference_clauses: true
      highlight_unusual_terms: true
      compare_to_templates: true
      template_library: /legal/clause-library/
    output: extracted_clauses
    timeout: 15m

  # --- Stage 3: Risk Assessment ---
  - id: risk-assessment
    name: Assess legal and business risk
    agent: risk-agent
    skill: legal-risk-scorer
    action: assess-risk
    input:
      document: "{{ stages.document-intake.output }}"
      clauses: "{{ stages.clause-extraction.output }}"
    config:
      risk_categories:
        - financial-exposure
        - ip-risk
        - compliance-risk
        - operational-risk
        - reputational-risk
      risk_levels: [critical, high, medium, low, acceptable]
      scoring_model: weighted-multi-factor
      benchmarks:
        - industry-standard
        - company-playbook
        - previous-agreements
      red_flags:
        - unlimited-liability
        - one-sided-indemnification
        - broad-ip-assignment
        - auto-renewal-without-notice
        - non-standard-governing-law
        - missing-data-protection
      generate_summary: true
    rules:
      - if: "overall_risk == 'critical'"
        action: escalate-to-general-counsel
        notify: legal-director
      - if: "red_flag_count > 3"
        action: flag-for-senior-review
        notify: senior-counsel
    output: risk_report
    timeout: 10m

  # --- Stage 4: Redline Suggestions ---
  - id: redline-suggestions
    name: Generate redline markup and alternative language
    agent: redline-agent
    skill: contract-redlining
    action: generate-redlines
    input:
      document: "{{ stages.document-intake.output }}"
      clauses: "{{ stages.clause-extraction.output }}"
      risk: "{{ stages.risk-assessment.output }}"
    config:
      redline_strategy: balanced  # aggressive, balanced, conservative
      use_playbook: true
      playbook_path: /legal/negotiation-playbook/
      alternative_language:
        source: clause-library
        provide_options: 2
      track_changes_format: docx
      comment_annotations: true
      priority_order:
        - critical-risk-clauses
        - high-risk-clauses
        - non-standard-terms
        - missing-protections
    output: redlined_document
    timeout: 15m

  # --- Stage 5: Negotiation Tracking ---
  - id: negotiation-tracking
    name: Track negotiation rounds and counterparty responses
    agent: negotiation-agent
    skill: negotiation-tracker
    action: manage-negotiation
    input:
      redlined: "{{ stages.redline-suggestions.output }}"
      document: "{{ stages.document-intake.output }}"
    config:
      max_rounds: 5
      track_fields:
        - clause_id
        - our_position
        - counterparty_position
        - status
        - compromise_offered
      version_control: true
      comparison_view: true
      deadline_tracking: true
      concession_tracking: true
      escalation_triggers:
        - deadlock_on_critical_clause
        - round_count_exceeded
        - deadline_approaching
    rules:
      - if: "round_count > config.max_rounds"
        action: escalate
        notify: legal-director
      - if: "all_resolved"
        action: proceed-to-approval
    output: negotiation_result
    timeout: 14d

  # --- Stage 6: Approval Routing ---
  - id: approval-routing
    name: Route for internal approval chain
    agent: approval-agent
    skill: approval-workflow
    action: route-approvals
    input:
      document: "{{ stages.negotiation-tracking.output }}"
      risk: "{{ stages.risk-assessment.output }}"
    config:
      approval_matrix:
        - contract_value_under: 50000
          approvers: [department-head]
        - contract_value_under: 250000
          approvers: [department-head, vp-finance]
        - contract_value_under: 1000000
          approvers: [department-head, vp-finance, cfo]
        - contract_value_over: 1000000
          approvers: [department-head, vp-finance, cfo, ceo]
      additional_approvers:
        - if_risk: critical
          add: general-counsel
        - if_type: data-protection
          add: ciso
      approval_deadline_hours: 48
      parallel_approval: false
      sequential_order: true
      reminder_hours: 24
    output: approval_result
    timeout: 7d

  # --- Stage 7: E-Signature ---
  - id: e-signature
    name: Send for electronic signature
    agent: signature-agent
    skill: e-sign-orchestrator
    action: collect-signatures
    input:
      document: "{{ stages.approval-routing.output }}"
      parties: "{{ stages.document-intake.output.parties }}"
    config:
      e_sign_platform: docusign  # or adobe-sign, hellosign
      signing_order:
        - role: counterparty
          order: 1
        - role: company-signer
          order: 2
      signature_fields:
        - type: signature
        - type: date
        - type: initials
          pages: all
      authentication:
        method: email
        additional: [sms-code]
      reminder_schedule:
        first_reminder_hours: 24
        subsequent_reminder_hours: 48
        max_reminders: 3
      expiry_days: 14
    rules:
      - if: "all_signed"
        action: proceed-to-filing
      - if: "declined"
        action: return-to-negotiation
        notify: legal-team
      - if: "expired"
        action: resend-or-escalate
        notify: legal-team
    output: signed_document
    timeout: 30d

  # --- Stage 8: Filing and Archival ---
  - id: filing
    name: File executed document and update records
    agent: filing-agent
    skill: document-management
    action: file-and-archive
    input:
      signed: "{{ stages.e-signature.output }}"
      metadata: "{{ stages.document-intake.output }}"
      risk: "{{ stages.risk-assessment.output }}"
    tasks:
      - store-in-clm
      - update-contract-registry
      - set-key-date-reminders
      - extract-obligations
      - notify-business-owners
      - archive-negotiation-history
    config:
      clm_system: ironclad  # or icertis, agiloft
      storage_format: pdf-a
      key_dates_to_track:
        - effective-date
        - expiration-date
        - renewal-notice-deadline
        - payment-milestones
      obligation_tracking: true
      retention_period_years: "{{ config.retention_years }}"
      searchable_index: true
    output: filing_result
    timeout: 5m

error_handling:
  max_retries: 2
  on_failure: notify-legal-ops
  notification_channel: slack
  on_signature_declined:
    action: return-to-negotiation
    notify: [lead-counsel, business-owner]
  on_approval_timeout:
    action: escalate
    escalate_to: legal-director
  confidentiality_breach:
    action: immediate-lockdown
    notify: [general-counsel, ciso]
    log_level: critical

notifications:
  channels:
    - type: slack
      target: "#legal-ops"
      events: [document-received, risk-assessed, redlines-ready, signed, filed]
    - type: email
      target: business-owner
      events: [approval-needed, signed, key-date-approaching]
    - type: calendar
      target: legal-team
      events: [renewal-notice-deadline, expiration-approaching]
    - type: webhook
      target: clm-system
      events: [filed, obligation-due]

```
