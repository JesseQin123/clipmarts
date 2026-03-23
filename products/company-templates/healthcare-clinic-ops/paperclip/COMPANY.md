---
schema: agentcompanies/v1
kind: company
slug: healthcare-clinic-ops
name: Healthcare Clinic Ops
description: HIPAA-aware clinic operations with scheduling, intake, charting, billing, referrals, prescriptions, and compliance
agents: [appointment-scheduler, patient-intake, chart-summarizer, billing-coder, referral-coordinator, prescription-tracker, compliance-auditor, patient-communicator, clinic-manager]
---

# Healthcare Clinic Ops Template

A complete 9-agent HIPAA-aware clinic operations team for Paperclip. Automates scheduling, patient intake, charting, billing, referrals, prescriptions, compliance, and patient communications.

## What's Included

```
company.yaml                    # Main org config with all 9 agents
agents/
  appointment-scheduler.md      # Patient scheduling and calendar management
  patient-intake.md             # Forms, insurance verification, consent
  chart-summarizer.md           # Clinical chart summaries for providers
  billing-coder.md              # ICD-10/CPT coding and claim generation
  referral-coordinator.md       # Specialist referrals and authorizations
  prescription-tracker.md       # Rx management and interaction checking
  compliance-auditor.md         # HIPAA compliance monitoring and auditing
  patient-communicator.md       # Reminders, follow-ups, education
  clinic-manager.md             # Operations oversight and capacity planning
workflows/
  patient-visit.yaml            # End-to-end visit from check-in to billing
  compliance-review.yaml        # Weekly HIPAA compliance audit
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r healthcare-clinic-ops/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. Configure HIPAA-compliant communication channels in `patient-communicator` settings.

4. Start scheduling patients:
   ```bash
   paperclip run appointment-scheduler schedule-appointment --input appointment.json
   ```

## Agent Pipeline

```
appointment-scheduler --> patient-intake --> chart-summarizer --> [Provider Visit]
                                                                       |
                               billing-coder <-------------------------+
                               prescription-tracker <------------------+
                               referral-coordinator <------------------+
                                                                       |
                               patient-communicator <------------------+
                                                                       |
compliance-auditor -----------------------------------------> clinic-manager
```

## Customization

- **Visit types**: Adjust `appointment-scheduler` visit type durations
- **Intake forms**: Modify `patient-intake` required_forms list
- **Code systems**: Update `billing-coder` code_systems configuration
- **Reminder schedule**: Change `patient-communicator` reminder_hours
- **Compliance areas**: Add audit areas in `compliance-auditor` config

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- HIPAA-compliant hosting environment with AES-256 encryption
- EHR integration for chart data (optional but recommended)
- Payer API access for insurance verification (optional)
