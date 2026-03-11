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
