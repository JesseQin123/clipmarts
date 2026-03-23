---
schema: agentcompanies/v1
kind: company
slug: education-course-factory
name: Education Course Factory
description: Course creation pipeline with curriculum design, lesson planning, quiz generation, content formatting, and student assessment
agents: [curriculum-designer, lesson-planner, quiz-generator, content-formatter, student-assessor, course-manager]
---

# Education Course Factory Template

A complete 6-agent course creation pipeline for Paperclip. Automates curriculum design, lesson planning, assessment generation, LMS formatting, and student progress tracking.

## What's Included

```
company.yaml                    # Main org config with all 6 agents
agents/
  curriculum-designer.md        # Course structure and learning objectives
  lesson-planner.md             # Detailed lesson plans and activities
  quiz-generator.md             # Assessments with varied question types
  content-formatter.md          # LMS-ready formatting and accessibility
  student-assessor.md           # Grading, feedback, and progress tracking
  course-manager.md             # Quality review and publishing coordination
workflows/
  course-creation.yaml          # End-to-end course production pipeline
  assessment-cycle.yaml         # Student submission grading and feedback
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r education-course-factory/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. (Optional) Configure your target LMS platform in `content-formatter` settings.

4. Request your first course:
   ```bash
   paperclip run curriculum-designer design-curriculum --input course-request.yaml
   ```

## Agent Pipeline

```
curriculum-designer --> lesson-planner --> quiz-generator
                                              |
                                        content-formatter --> course-manager
                                              |
                                        student-assessor --> course-manager
```

## Customization

- **Lesson duration**: Adjust `lesson-planner` lesson_duration setting
- **Question types**: Modify `quiz-generator` question_types list
- **LMS platform**: Update `content-formatter` lms_platforms config
- **Auto-grade types**: Change `student-assessor` auto_grade list

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- LMS API credentials for content publishing (optional)
