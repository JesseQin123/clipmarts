---
name: Patient-Intake-to-Chart Workflow
description: Workflow recipe: Patient-Intake-to-Chart Workflow
slug: patient-intake-to-chart
---

# Patient-Intake-to-Chart Workflow

A HIPAA-compliant patient intake automation from initial registration through chart creation and provider assignment. Designed for clinics, urgent care centers, and emergency departments.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Patient Registration** | Collect demographics, verify identity, check for duplicates, capture consent |
| **Insurance Verification** | Real-time eligibility check, benefits lookup, prior auth initiation |
| **Medical History Intake** | Structured history collection with medication cross-reference and drug interaction checks |
| **Vitals Collection** | Record and validate vitals, calculate BMI/MAP, flag abnormal readings |
| **Triage Assessment** | ESI-based acuity scoring, red flag detection, priority queuing |
| **Chart Creation** | Assemble FHIR-R4 compliant EHR chart from all collected data |
| **Provider Assignment** | Match provider by specialty, load, language, and insurance panel |
| **Handoff** | Notify provider, update patient tracker, send patient confirmation |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r patient-intake-to-chart/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - EHR System (Epic, Cerner, or Athena via FHIR API)
   - Insurance Clearinghouse (Availity or Change Healthcare)
   - Patient Portal (for self-service intake)
   - SMS Gateway (Twilio for patient notifications)
   - Pager System (PagerDuty for clinical escalations)

3. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Patient Intake Flow

```
Registration --> Insurance Verify --> Medical History --> Vitals
                                                           |
                                                    Triage Assessment
                                                           |
                                              Chart Creation --> Provider Assignment
                                                                       |
                                                                   Handoff & Notify
```

## HIPAA Compliance Notes

This workflow includes built-in HIPAA safeguards:

- **Encryption**: All PHI fields encrypted with AES-256 at rest and in transit
- **Audit Logging**: Every access to patient data is logged with user, timestamp, and action
- **Minimum Necessary**: Each agent only receives the PHI fields required for its task
- **Breach Protocol**: Automatic lockdown and notification chain on suspected PHI breach
- **Data Retention**: Configurable retention period (default 7 years per HIPAA requirements)
- **Access Controls**: Role-based access enforced at every stage

**Important**: This workflow provides technical safeguards but does not replace your organization's HIPAA compliance program. Ensure your BAAs (Business Associate Agreements) cover all connected services. Consult your compliance officer before deploying in production.

## Customization

- **EHR system**: Change `chart-creation.config.ehr_system` to match your EHR (epic, cerner, athena)
- **Triage system**: Modify `triage-assessment.config.triage_system` if not using ESI
- **Vital thresholds**: Adjust `vitals-collection.config.abnormal_thresholds` for your patient population
- **Provider matching**: Edit `provider-assignment.config.matching_criteria` priority order
- **Wait time SLAs**: Update `provider-assignment.config.max_wait_time_minutes` per acuity level
- **Escalation path**: Modify `error_handling.escalation_path` for your org structure
- **Consent forms**: Add or remove from `patient-registration.config.consent_forms`

## Expected Outputs

- Fully populated EHR chart with demographics, history, vitals, and triage notes
- Insurance verification result with copay, deductible, and authorization status
- Provider assignment with estimated wait time
- Complete audit trail of all intake actions
- Patient notification via SMS and portal

## Best Used With

- Healthcare MCP Bundle (EHR, clearinghouse, pharmacy integrations)
- Medical Coding Agent skill (ICD-10, CPT auto-suggestion)
- Patient Communication Agent skill (multilingual intake support)


## Workflow Definition

```yaml
# Patient-Intake-to-Chart Workflow
# End-to-end patient intake automation from registration through provider assignment
# Designed with HIPAA compliance checkpoints at every stage

name: patient-intake-to-chart
version: "1.0"
description: Automate patient intake from registration through chart creation and provider assignment
industry: healthcare

triggers:
  - type: manual
    label: Walk-in patient registration
  - type: webhook
    source: patient-portal
    event: new-registration
  - type: webhook
    source: appointment-scheduler
    event: pre-visit-intake

config:
  hipaa_mode: true
  encryption: AES-256
  audit_logging: true
  data_retention_days: 2555  # 7 years per HIPAA
  phi_fields: [name, dob, ssn, address, phone, email, medical_history, insurance_id]

stages:
  # --- Stage 1: Patient Registration ---
  - id: patient-registration
    name: Register patient and collect demographics
    agent: intake-agent
    skill: patient-registration
    action: collect-demographics
    input:
      source: "{{ trigger.source }}"
      form_data: "{{ trigger.form_data }}"
    config:
      required_fields: [first_name, last_name, dob, phone, address, emergency_contact]
      optional_fields: [email, preferred_language, preferred_pharmacy]
      duplicate_check: true
      duplicate_match_on: [last_name, dob, phone]
      consent_forms: [treatment-consent, privacy-notice, telehealth-consent]
      id_verification: true
    output: registered_patient
    timeout: 15m

  # --- Stage 2: Insurance Verification ---
  - id: insurance-verification
    name: Verify insurance eligibility and benefits
    agent: insurance-agent
    skill: eligibility-check
    action: verify-coverage
    input:
      patient: "{{ stages.patient-registration.output }}"
    config:
      payer_clearinghouse: availity
      verification_types: [eligibility, benefits, prior_auth]
      check_fields: [copay, deductible, coinsurance, out_of_pocket_max]
      cache_duration_hours: 24
      fallback_payers: [secondary, tertiary]
    rules:
      - if: "eligibility == 'inactive'"
        action: flag-for-review
        notify: front-desk
      - if: "eligibility == 'active' AND prior_auth_required == true"
        action: initiate-prior-auth
      - if: "eligibility == 'active'"
        action: proceed
    output: insurance_result
    timeout: 10m

  # --- Stage 3: Medical History Intake ---
  - id: medical-history
    name: Collect and structure medical history
    agent: history-agent
    skill: medical-history-intake
    action: collect-history
    input:
      patient: "{{ stages.patient-registration.output }}"
      insurance: "{{ stages.insurance-verification.output }}"
    config:
      sections:
        - chief_complaint
        - history_of_present_illness
        - past_medical_history
        - surgical_history
        - medications
        - allergies
        - family_history
        - social_history
        - review_of_systems
      medication_cross_reference: true
      allergy_severity_classification: true
      drug_interaction_check: true
      structured_output_format: FHIR-R4
    output: medical_history
    timeout: 20m

  # --- Stage 4: Vitals and Pre-Assessment ---
  - id: vitals-collection
    name: Record vitals and nursing pre-assessment
    agent: nursing-agent
    skill: vitals-recording
    action: collect-vitals
    input:
      patient: "{{ stages.patient-registration.output }}"
      history: "{{ stages.medical-history.output }}"
    config:
      required_vitals: [blood_pressure, heart_rate, temperature, respiratory_rate, oxygen_saturation, weight, height]
      calculate: [bmi, map]
      abnormal_thresholds:
        blood_pressure_systolic_high: 180
        blood_pressure_diastolic_high: 120
        heart_rate_high: 120
        heart_rate_low: 50
        temperature_high: 101.0
        oxygen_saturation_low: 92
      pain_scale: true
      fall_risk_assessment: true
    rules:
      - if: "any_critical_vital == true"
        action: escalate-immediately
        notify: charge-nurse
    output: vitals_result
    timeout: 10m

  # --- Stage 5: Triage Assessment ---
  - id: triage-assessment
    name: Assess acuity and prioritize patient
    agent: triage-agent
    skill: esi-triage
    action: assess-acuity
    input:
      patient: "{{ stages.patient-registration.output }}"
      history: "{{ stages.medical-history.output }}"
      vitals: "{{ stages.vitals-collection.output }}"
    config:
      triage_system: ESI  # Emergency Severity Index
      acuity_levels:
        1: immediate-life-threat
        2: emergent
        3: urgent
        4: less-urgent
        5: non-urgent
      assessment_factors: [chief_complaint, vital_signs, pain_level, symptom_duration, comorbidities]
      red_flags: [chest_pain, stroke_symptoms, difficulty_breathing, altered_consciousness, severe_bleeding]
      documentation_required: true
    rules:
      - if: "acuity_level <= 2"
        action: immediate-provider-alert
        notify: [attending-physician, charge-nurse]
      - if: "acuity_level == 3"
        action: priority-queue
      - if: "acuity_level >= 4"
        action: standard-queue
    output: triage_result
    timeout: 10m

  # --- Stage 6: Chart Creation ---
  - id: chart-creation
    name: Create electronic health record chart
    agent: ehr-agent
    skill: chart-builder
    action: create-chart
    input:
      patient: "{{ stages.patient-registration.output }}"
      insurance: "{{ stages.insurance-verification.output }}"
      history: "{{ stages.medical-history.output }}"
      vitals: "{{ stages.vitals-collection.output }}"
      triage: "{{ stages.triage-assessment.output }}"
    config:
      ehr_system: epic  # or cerner, athena
      chart_format: FHIR-R4
      sections:
        - demographics
        - insurance
        - chief_complaint
        - history_of_present_illness
        - past_medical_history
        - medications
        - allergies
        - vitals
        - triage_notes
      auto_populate: true
      validation_rules: [required-fields, code-validation, date-consistency]
      attach_consent_forms: true
    output: patient_chart
    timeout: 5m

  # --- Stage 7: Provider Assignment ---
  - id: provider-assignment
    name: Match and assign appropriate provider
    agent: scheduling-agent
    skill: provider-matching
    action: assign-provider
    input:
      chart: "{{ stages.chart-creation.output }}"
      triage: "{{ stages.triage-assessment.output }}"
      patient: "{{ stages.patient-registration.output }}"
    config:
      matching_criteria:
        - specialty_match
        - acuity_capability
        - current_patient_load
        - patient_preference
        - language_match
        - insurance_panel
      load_balancing: true
      max_wait_time_minutes:
        acuity_1: 0
        acuity_2: 10
        acuity_3: 30
        acuity_4: 60
        acuity_5: 120
      notify_provider: true
      update_tracking_board: true
    output: assignment_result
    timeout: 5m

  # --- Stage 8: Handoff and Notification ---
  - id: handoff
    name: Complete intake and notify all parties
    agent: coordinator-agent
    skill: care-coordination
    action: finalize-intake
    input:
      chart: "{{ stages.chart-creation.output }}"
      assignment: "{{ stages.provider-assignment.output }}"
      patient: "{{ stages.patient-registration.output }}"
    tasks:
      - update-patient-tracker
      - notify-assigned-provider
      - send-patient-confirmation
      - update-waiting-room-display
      - log-intake-completion
    config:
      patient_notification_channels: [sms, patient-portal]
      provider_notification_channels: [ehr-alert, pager]
      include_summary: true
    output: handoff_result
    timeout: 5m

error_handling:
  max_retries: 2
  on_failure: notify-supervisor
  notification_channel: pager
  phi_breach_protocol:
    action: immediate-lockdown
    notify: [compliance-officer, it-security, privacy-officer]
    log_level: critical
  escalation_path:
    - role: charge-nurse
      after_minutes: 5
    - role: department-supervisor
      after_minutes: 15
    - role: administrator-on-call
      after_minutes: 30

notifications:
  channels:
    - type: ehr-alert
      target: assigned-provider
      events: [chart-created, intake-complete]
    - type: sms
      target: patient
      events: [registration-complete, provider-assigned]
    - type: pager
      target: charge-nurse
      events: [critical-vital, high-acuity]
    - type: dashboard
      target: waiting-room-display
      events: [patient-registered, provider-assigned]

audit:
  log_all_access: true
  log_phi_access: true
  retention_years: 7
  export_format: [JSON, HL7-FHIR]

```
