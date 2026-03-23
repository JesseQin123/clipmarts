---
name: Hire-to-Onboard Workflow
description: Workflow recipe: Hire-to-Onboard Workflow
slug: hire-to-onboard
---

# Hire-to-Onboard Workflow

A complete hiring lifecycle automation from approved requisition through a new hire's first day. Covers sourcing, screening, interviews, offers, background checks, and onboarding setup.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Job Creation** | Generate job posting, publish to Greenhouse/LinkedIn/careers page |
| **Sourcing** | Multi-channel candidate outreach (LinkedIn, GitHub, referrals) |
| **Resume Screening** | Score applications by experience, skills, culture fit |
| **Phone Screen** | Schedule 30-min calls, score with standardized rubric |
| **Technical Interview** | Multi-round loop: coding, system design, culture fit |
| **Offer Generation** | Build comp package from bands, route for approval |
| **Background Check** | Run criminal, employment, education checks via Checkr |
| **Onboarding Setup** | Provision accounts, order equipment, assign buddy |
| **Day One Checklist** | Welcome message, 1:1s, docs, environment setup, intros |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r hire-to-onboard/ ~/.paperclip/workflows/
   ```

2. Set your environment variables:
   ```bash
   export COMP_BANDS_PATH="/path/to/compensation-bands.json"
   ```

3. Connect MCP servers:
   - Greenhouse (ATS — jobs, candidates, offers)
   - BambooHR (HRIS — employee records, onboarding)
   - Slack (team communication, channel management)
   - Google Calendar (interview scheduling)

4. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Hiring Pipeline Flow

```
Req Approved --> Create Job --> Source Candidates --> Screen Resumes
                                                          |
                                           Phone Screen --> Tech Interview
                                                                |
                                              [Pass] --> Generate Offer
                                                              |
                                          [Accepted] --> Background Check
                                                              |
                                            [Clear] --> Onboarding Setup
                                                              |
                                                        Day One Checklist
```

## Customization

- **Scoring criteria**: Adjust `resume-screening.config.scoring_criteria` weights
- **Interview rounds**: Modify `technical-interview.config.rounds` for your process
- **Offer expiry**: Change `offer-generation.config.offer_expiry_days`
- **Background checks**: Update `background-check.config.checks` list
- **Day-one tasks**: Edit `day-one-checklist.tasks` for your onboarding flow

## Best Used With

- HR MCP Bundle (Greenhouse, BambooHR, Slack)
- Content Writer skill (for job description drafting)
- Scheduler Agent skill (for interview coordination)


## Workflow Definition

```yaml
# Hire-to-Onboard Workflow
# Complete hiring lifecycle from job creation through employee onboarding
# Handles sourcing, screening, interviews, offers, background checks, and day-one setup

name: hire-to-onboard
version: "1.0"
description: End-to-end hiring automation from job requisition to new hire's first day

trigger:
  event: hiring-request-approved
  sources: [hiring-manager, hr-system]

stages:
  # ─── Stage 1: Job Creation ───
  - id: job-creation
    name: Create and publish job posting
    agent: recruiting-agent
    action: create-job-posting
    input:
      role: "{{ trigger.role }}"
      department: "{{ trigger.department }}"
      hiring_manager: "{{ trigger.hiring_manager }}"
      requirements: "{{ trigger.requirements }}"
    config:
      template_library: standard-jds
      publish_to: [greenhouse, linkedin, company-site]
      include_salary_range: true
      dei_language_check: true
    output: job_posting
    timeout: 10m

  # ─── Stage 2: Sourcing ───
  - id: sourcing
    name: Source and attract candidates
    agent: sourcing-agent
    action: find-candidates
    input:
      job: "{{ stages.job-creation.output }}"
    config:
      channels: [linkedin-recruiter, github, referrals, job-boards]
      outreach_templates: role-specific
      max_outreach_per_day: 25
      track_responses: true
    output: candidate_pipeline

  # ─── Stage 3: Resume Screening ───
  - id: resume-screening
    name: Screen incoming applications
    agent: screening-agent
    action: evaluate-resumes
    input:
      candidates: "{{ stages.sourcing.output }}"
      job: "{{ stages.job-creation.output }}"
    config:
      scoring_criteria:
        - experience_match: 0.3
        - skills_match: 0.3
        - education_fit: 0.15
        - culture_signals: 0.15
        - recency_bonus: 0.1
      pass_threshold: 60
      auto_reject_below: 30
      rejection_template: kind-decline
    output: screened_candidates

  # ─── Stage 4: Phone Screen ───
  - id: phone-screen
    name: Schedule and conduct phone screens
    agent: scheduler-agent
    action: run-phone-screens
    input:
      candidates: "{{ stages.resume-screening.output }}"
    config:
      duration_minutes: 30
      available_slots: "weekdays 10:00-16:00"
      interviewer: recruiter
      scorecard_template: phone-screen
      advance_threshold: 70
    output: phone_screen_results

  # ─── Stage 5: Technical Interview ───
  - id: technical-interview
    name: Schedule technical interview loop
    agent: interview-agent
    action: run-interview-loop
    input:
      candidates: "{{ stages.phone-screen.output }}"
      job: "{{ stages.job-creation.output }}"
    config:
      rounds:
        - name: coding-exercise
          duration_minutes: 60
          interviewer_pool: engineering-team
        - name: system-design
          duration_minutes: 45
          interviewer_pool: senior-engineering
        - name: culture-fit
          duration_minutes: 30
          interviewer_pool: cross-functional
      scheduling_buffer_days: 3
      scorecard_template: technical-loop
      debrief_required: true
    output: interview_results

  # ─── Stage 6: Offer Generation ───
  - id: offer-generation
    name: Generate and send offer
    agent: offer-agent
    action: create-offer
    trigger_on: interview-debrief-positive
    input:
      candidate: "{{ stages.technical-interview.output.selected }}"
      job: "{{ stages.job-creation.output }}"
    config:
      compensation_bands: "${COMP_BANDS_PATH}"
      include: [base-salary, equity, benefits-summary, start-date-options]
      approval_chain: [hiring-manager, hr-director]
      offer_expiry_days: 7
    output: offer_letter
    requires_approval: true

  # ─── Stage 7: Background Check ───
  - id: background-check
    name: Initiate background check
    agent: compliance-agent
    action: run-background-check
    trigger_on: offer-accepted
    input:
      candidate: "{{ stages.offer-generation.output }}"
    config:
      provider: checkr
      checks: [criminal, employment-verification, education-verification]
      timeout_days: 10
    rules:
      - if: "status == 'clear'"
        action: proceed
      - if: "status == 'review'"
        action: escalate-to-hr
      - if: "status == 'failed'"
        action: rescind-offer
    output: background_result

  # ─── Stage 8: Onboarding Setup ───
  - id: onboarding-setup
    name: Prepare onboarding environment
    agent: onboarding-agent
    action: setup-onboarding
    trigger_on: background-check-cleared
    input:
      new_hire: "{{ stages.offer-generation.output }}"
      department: "{{ trigger.department }}"
    tasks:
      - create-bamboohr-profile
      - provision-email-and-slack
      - order-equipment
      - assign-onboarding-buddy
      - create-training-schedule
      - add-to-team-channels
    output: onboarding_env

  # ─── Stage 9: Day One Checklist ───
  - id: day-one-checklist
    name: Execute day-one onboarding
    agent: onboarding-agent
    action: run-day-one
    trigger:
      event: start-date-reached
    input:
      new_hire: "{{ stages.onboarding-setup.output }}"
    tasks:
      - send-welcome-message
      - schedule-manager-1on1
      - share-onboarding-docs
      - set-up-dev-environment
      - introduce-to-team
      - schedule-30-60-90-checkins
    output: onboarded_employee

error_handling:
  max_retries: 2
  on_failure: notify-owner
  notification_channel: slack

```
