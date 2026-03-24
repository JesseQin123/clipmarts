---
name: Enrollment-to-Course Workflow
description: Workflow recipe: Enrollment-to-Course Workflow
slug: enrollment-to-course
---

# Enrollment-to-Course Workflow

A complete student enrollment automation from registration through course assignment, LMS provisioning, welcome communication, orientation, and progress tracking. Built for universities, colleges, and online education platforms.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Student Enrollment** | Process registration, verify identity, check financial holds, validate documents |
| **Prerequisite Check** | Verify course prerequisites, GPA requirements, placement scores, detect conflicts |
| **Course Assignment** | Assign sections based on preferences, balance capacity, generate schedule |
| **LMS Provisioning** | Create accounts, enroll in course shells, set up collaboration tools |
| **Welcome Communication** | Send personalized welcome package with schedule, login info, and resources |
| **Orientation Scheduling** | Auto-assign orientation sessions with calendar invites and reminders |
| **Progress Tracking** | Configure early warning alerts, advisor dashboards, and intervention triggers |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r enrollment-to-course/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - Student Information System (Banner, PeopleSoft, or Workday Student)
   - LMS (Canvas, Blackboard, Moodle, or D2L)
   - Email Service (for welcome packages and notifications)
   - SMS Gateway (Twilio for reminders)
   - Calendar (Google Calendar or Outlook for orientation invites)

3. Configure academic settings:
   - Set `config.academic_calendar` to your term structure
   - Update `config.sis_system` and `config.lms_platform` for your tools
   - Customize prerequisite rules for your catalog

4. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Enrollment Flow

```
Enrollment --> Prerequisite Check --> Course Assignment --> LMS Provisioning
                   |                                            |
            [Not Met] --> Advisor             Welcome Communication
                                                    |
                                          Orientation Scheduling
                                                    |
                                          Progress Tracking Setup
```

## Customization

- **SIS system**: Change `config.sis_system` to banner, peoplesoft, or workday-student
- **LMS platform**: Change `config.lms_platform` to canvas, blackboard, moodle, or d2l
- **Document requirements**: Modify `student-enrollment.config.document_requirements`
- **Prerequisite sources**: Update `prerequisite-check.config.prerequisite_sources`
- **Assignment strategy**: Switch `course-assignment.config.assignment_strategy`
- **Alert thresholds**: Tune `progress-tracking.config.alert_thresholds` for your standards
- **Orientation types**: Add or remove from `orientation-scheduling.config.orientation_types`
- **Welcome package**: Customize `welcome-communication.config.welcome_package` contents
- **Early warning**: Adjust `progress-tracking.config.early_warning_system` triggers

## Expected Outputs

- Verified student enrollment with document compliance status
- Prerequisite validation report with alternative suggestions if unmet
- Optimized course schedule in iCal format
- Provisioned LMS accounts with pre-loaded first-week content
- Personalized welcome package delivered via email, SMS, and portal
- Orientation session assignment with calendar invites
- Configured progress tracking with advisor and student dashboards

## Best Used With

- Education MCP Bundle (SIS, LMS, library system integrations)
- Academic Advising Agent skill (for course recommendation)
- Student Success Agent skill (for proactive intervention management)


## Workflow Definition

```yaml
# Enrollment-to-Course Workflow
# End-to-end student enrollment automation from registration through course setup
# Handles prerequisites, LMS provisioning, communications, and progress tracking

name: enrollment-to-course
version: "1.0"
description: Automate student enrollment from registration through course assignment, LMS setup, and progress tracking
industry: education

triggers:
  - type: manual
    label: Manual student enrollment
  - type: webhook
    source: admissions-portal
    event: enrollment-submitted
  - type: webhook
    source: sis
    event: student-admitted
  - type: schedule
    cron: "0 8 1 1,5,9 *"  # Semester start: Jan, May, Sep

config:
  academic_calendar: semester
  sis_system: banner  # or peoplesoft, workday-student
  lms_platform: canvas  # or blackboard, moodle, d2l

stages:
  # --- Stage 1: Student Enrollment ---
  - id: student-enrollment
    name: Process student enrollment and verify identity
    agent: enrollment-agent
    skill: student-registration
    action: process-enrollment
    input:
      source: "{{ trigger.source }}"
      student_data: "{{ trigger.student_data }}"
      program: "{{ trigger.program }}"
    config:
      required_fields:
        - full_name
        - student_id
        - email
        - program_code
        - enrollment_type  # full-time, part-time, audit
      identity_verification: true
      duplicate_check: true
      document_requirements:
        - government_id
        - transcripts
        - immunization_records
      financial_hold_check: true
      visa_status_check: true  # for international students
    rules:
      - if: "financial_hold == true"
        action: block-enrollment
        notify: [student, bursar-office]
      - if: "missing_documents > 0"
        action: conditional-enrollment
        notify: student
        deadline_days: 14
    output: enrolled_student
    timeout: 10m

  # --- Stage 2: Prerequisite Check ---
  - id: prerequisite-check
    name: Verify course prerequisites and placement
    agent: academic-agent
    skill: prerequisite-validator
    action: check-prerequisites
    input:
      student: "{{ stages.student-enrollment.output }}"
    config:
      check_types:
        - course-prerequisites
        - gpa-requirements
        - placement-test-scores
        - credit-hour-limits
        - time-conflicts
        - repeat-policy
      prerequisite_sources: [transcript, transfer-credits, ap-credits, placement-tests]
      override_allowed: true
      override_requires: department-chair-approval
      waitlist_enabled: true
      max_waitlist_position: 10
    rules:
      - if: "prerequisites_met == false AND override_requested == false"
        action: suggest-alternatives
        notify: student
      - if: "time_conflict == true"
        action: flag-conflict
        notify: [student, advisor]
      - if: "section_full == true AND waitlist_available"
        action: add-to-waitlist
        notify: student
    output: prerequisite_result
    timeout: 5m

  # --- Stage 3: Course Assignment ---
  - id: course-assignment
    name: Assign student to course sections
    agent: scheduling-agent
    skill: course-scheduler
    action: assign-courses
    input:
      student: "{{ stages.student-enrollment.output }}"
      prerequisites: "{{ stages.prerequisite-check.output }}"
    config:
      assignment_strategy: preference-based
      consider_factors:
        - student-time-preferences
        - instructor-ratings
        - campus-location
        - learning-modality  # in-person, online, hybrid
        - section-capacity
      auto_balance_sections: true
      generate_schedule: true
      schedule_format: ical
      confirm_with_student: true
    output: course_assignments
    timeout: 5m

  # --- Stage 4: LMS Provisioning ---
  - id: lms-provisioning
    name: Set up student accounts in learning management system
    agent: lms-agent
    skill: lms-provisioner
    action: provision-access
    input:
      student: "{{ stages.student-enrollment.output }}"
      courses: "{{ stages.course-assignment.output }}"
    config:
      lms_platform: "{{ config.lms_platform }}"
      provisioning_tasks:
        - create-or-update-account
        - enroll-in-course-shells
        - assign-role  # student, ta, auditor
        - grant-library-access
        - setup-collaboration-tools
        - enable-plagiarism-checker
      content_preload:
        - syllabus
        - first-week-materials
        - welcome-announcement
      tool_integrations:
        - video-conferencing  # zoom, teams
        - discussion-forums
        - assignment-dropbox
        - grade-center
      accessibility:
        - screen-reader-compatible
        - captioned-videos
        - alt-text-images
    output: lms_accounts
    timeout: 10m

  # --- Stage 5: Welcome Communication ---
  - id: welcome-communication
    name: Send personalized welcome package
    agent: communication-agent
    skill: student-communicator
    action: send-welcome
    input:
      student: "{{ stages.student-enrollment.output }}"
      courses: "{{ stages.course-assignment.output }}"
      lms: "{{ stages.lms-provisioning.output }}"
    config:
      channels: [email, sms, student-portal]
      welcome_package:
        - personalized-welcome-letter
        - course-schedule-summary
        - lms-login-instructions
        - campus-map
        - important-dates-calendar
        - student-handbook-link
        - tech-support-contacts
      instructor_introduction:
        enabled: true
        include: [name, office-hours, contact-info]
      personalization:
        - use-preferred-name
        - language-preference
        - program-specific-resources
    output: communication_result
    timeout: 5m

  # --- Stage 6: Orientation Scheduling ---
  - id: orientation-scheduling
    name: Schedule and register for orientation events
    agent: orientation-agent
    skill: event-scheduler
    action: schedule-orientation
    input:
      student: "{{ stages.student-enrollment.output }}"
      courses: "{{ stages.course-assignment.output }}"
    config:
      orientation_types:
        - general-campus
        - program-specific
        - international-student  # if applicable
        - online-student  # if applicable
        - transfer-student  # if applicable
      session_components:
        - campus-tour
        - academic-advising
        - technology-setup
        - library-orientation
        - student-services-overview
        - peer-mentor-matching
      scheduling:
        auto_assign: true
        allow_reschedule: true
        send_calendar_invite: true
        reminder_hours: [48, 24, 2]
      virtual_option: true
      recording_available: true
    output: orientation_schedule
    timeout: 5m

  # --- Stage 7: Progress Tracking Setup ---
  - id: progress-tracking
    name: Configure academic progress tracking and alerts
    agent: tracking-agent
    skill: progress-monitor
    action: setup-tracking
    input:
      student: "{{ stages.student-enrollment.output }}"
      courses: "{{ stages.course-assignment.output }}"
      lms: "{{ stages.lms-provisioning.output }}"
    config:
      tracking_metrics:
        - assignment-completion
        - grade-trends
        - attendance
        - lms-engagement
        - discussion-participation
      alert_thresholds:
        grade_below: 70
        assignments_missed: 2
        attendance_below_percent: 80
        no_lms_login_days: 7
      early_warning_system: true
      advisor_dashboard: true
      student_dashboard: true
      reporting:
        frequency: weekly
        recipients: [student, advisor, instructor]
      interventions:
        - tutoring-referral
        - advisor-meeting
        - study-group-suggestion
        - counseling-referral
    output: tracking_config
    timeout: 5m

error_handling:
  max_retries: 2
  on_failure: notify-registrar
  notification_channel: email
  on_prerequisite_failure:
    action: route-to-advisor
    notify: [student, academic-advisor]
  on_lms_failure:
    action: manual-enrollment-request
    notify: it-helpdesk
  on_financial_hold:
    action: block-and-notify
    notify: [student, bursar-office]

notifications:
  channels:
    - type: email
      target: student
      events: [enrolled, courses-assigned, lms-ready, orientation-scheduled]
    - type: sms
      target: student
      events: [enrollment-confirmed, orientation-reminder]
    - type: email
      target: academic-advisor
      events: [student-enrolled, prerequisite-override-needed, progress-alert]
    - type: dashboard
      target: registrar
      events: [enrollment-complete, enrollment-blocked, waitlist-update]
    - type: email
      target: instructor
      events: [new-student-enrolled, roster-updated]

```
