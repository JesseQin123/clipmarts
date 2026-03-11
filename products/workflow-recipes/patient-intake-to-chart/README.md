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
