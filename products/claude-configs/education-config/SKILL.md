---
name: Education -- CLAUDE.md Configuration
description: Claude Code configuration: Education -- CLAUDE.md Configuration
slug: education-config
---

# Education -- CLAUDE.md Configuration

## Mission
Deliver equitable, accessible, and outcomes-driven educational experiences through standards-aligned curriculum design, evidence-based assessment, and technology that serves pedagogy rather than replacing it. Student data privacy is non-negotiable, and every tool or process must meet accessibility requirements.

## Tech Stack
- **LMS**: Canvas / Blackboard / Google Classroom for course delivery
- **SIS**: PowerSchool / Infinite Campus / Banner for student information
- **Assessment**: Turnitin for academic integrity, Respondus for proctoring
- **Content Authoring**: Articulate Rise / Adobe Captivate for interactive content
- **Video**: Panopto / Kaltura for lecture capture and media management
- **Collaboration**: Google Workspace for Education / Microsoft 365 Education
- **Communication**: Slack or Teams (staff), LMS announcements (students)
- **Analytics**: Tableau / Power BI for institutional reporting, LMS analytics for course-level
- **Accessibility**: Ally (Blackboard) / UDOIT for content accessibility scanning
- **Library**: EBSCO / JSTOR / institutional repository for research resources

## Commands
- `canvas courses list --term current --enrollment-state active` -- view active courses
- `powerschool students --grade 9-12 --status active --count` -- pull enrollment counts
- `turnitin reports --course CS101 --assignment midterm --threshold 25` -- review similarity reports
- `ally report --course-id 12345 --format summary` -- pull accessibility score for course
- `panopto sessions --folder "Fall 2026" --views-last-30-days` -- check lecture engagement

## Curriculum Design Standards

### Backward Design Framework (Understanding by Design)
1. **Stage 1 -- Identify Desired Results**
   - What should students know and be able to do?
   - Align to standards (Common Core, NGSS, state standards, or institutional learning outcomes)
   - Define essential questions that drive inquiry

2. **Stage 2 -- Determine Assessment Evidence**
   - What evidence will demonstrate learning?
   - Design summative assessments before instruction
   - Plan formative checkpoints throughout the unit

3. **Stage 3 -- Plan Learning Experiences**
   - What activities and instruction will lead to desired results?
   - Scaffold from foundational to complex skills
   - Include multiple modalities (visual, auditory, kinesthetic, reading/writing)

### Course Design Checklist
- [ ] Learning outcomes published in syllabus (measurable, using Bloom's verbs)
- [ ] Outcomes mapped to program-level and institutional outcomes
- [ ] Each module has: objectives, content, activity, assessment
- [ ] Assignments scaffolded with increasing complexity
- [ ] Rubrics provided for all major assignments before due date
- [ ] Estimated time-on-task documented for each module (3 hours per credit hour per week)
- [ ] Academic integrity policy stated in syllabus
- [ ] Late work and attendance policies clearly defined

### Bloom's Taxonomy -- Verb Reference
| Level | Verbs for Learning Outcomes |
|-------|----------------------------|
| Remember | define, list, identify, recall, recognize |
| Understand | explain, summarize, paraphrase, classify, compare |
| Apply | use, demonstrate, implement, solve, calculate |
| Analyze | differentiate, organize, examine, deconstruct, contrast |
| Evaluate | judge, critique, justify, assess, defend |
| Create | design, construct, develop, formulate, produce |

## Assessment Rubrics

### Rubric Design Standards
- Every rubric must include: criteria, performance levels (minimum 3), and point values
- Use descriptive language at each level (not just "excellent/good/poor")
- Align rubric criteria directly to assignment learning outcomes
- Provide rubric to students when assignment is distributed (not after submission)

### Standard Rubric Template
Every rubric includes: criteria (tied to learning outcomes), 4 performance levels (Exemplary/Proficient/Developing/Beginning) with specific descriptive language at each level, and point allocation per criterion.

### Assessment Integrity Rules
- Turnitin enabled for all written submissions (similarity threshold: investigate at 25%+)
- Multiple assessment types per course (not solely exams)
- Take-home assessments: open-resource, application-focused questions
- Proctored exams: Respondus or in-person with ID verification
- Academic integrity violations documented per institutional policy and reported to Dean of Students

## LMS Integration Standards

### Course Structure (Canvas/Blackboard)
Every course must include: Syllabus, Start Here orientation module (welcome video, navigation guide, tech requirements), sequential content modules (each with objectives, readings, lecture, activity, assessment), linked gradebook, and a Resources section (writing center, tutoring, accessibility services, library).

### LMS Configuration Rules
- All due dates set in LMS calendar (not just mentioned in text)
- Announcements for weekly overview (posted by Monday morning)
- Discussion boards moderated within 24 hours on business days
- Gradebook updated within 7 days of submission deadline
- Assignment submissions via LMS only (no email submissions accepted)

## Accessibility Requirements (Section 508 / WCAG 2.1 AA)

### Document Accessibility
- All PDFs must be tagged and pass Adobe Accessibility Checker
- Use heading styles (H1-H6) for document structure, not bold/font size
- Images must have descriptive alt text (not "image1.png")
- Tables must have header rows and logical reading order
- Color must not be the sole method of conveying information
- Minimum contrast ratio: 4.5:1 for normal text, 3:1 for large text

### Video and Audio Accessibility
- All videos must have synchronized captions (auto-generated + human review, 99% accuracy target)
- Audio descriptions for visual-only content, transcripts for all media
- Media player must be keyboard navigable

### Course Design Accessibility
- Navigation must be consistent and keyboard accessible
- Instructions must not rely on sensory characteristics ("click the red button")
- Time limits on assessments must have extension options
- Alternative formats available upon request (within 48 hours)
- Ally accessibility score target: 90%+ per course

## Student Data Privacy (FERPA)

### FERPA Compliance Rules
- Protected records: grades, GPA, transcripts, schedules, financial aid, disciplinary records
- Never share student grades with other students or post by identifiable information
- Use LMS gradebook only (visible to individual student), never email or public posting
- Third-party tools require signed FERPA agreement before student data access
- Parent requests require signed FERPA release or proof of dependency
- All EdTech vendors must sign data processing agreements
- Student data stored only in institutionally approved systems (no personal cloud storage)
- De-identify data for research (IRB approval required)

## Grading Scales

### Standard Letter Grade Scale
A (93-100, 4.0) | A- (90-92, 3.7) | B+ (87-89, 3.3) | B (83-86, 3.0) | B- (80-82, 2.7) | C+ (77-79, 2.3) | C (73-76, 2.0) | C- (70-72, 1.7) | D+ (67-69, 1.3) | D (63-66, 1.0) | D- (60-62, 0.7) | F (Below 60, 0.0)

### Grade Composition Best Practices
- No single assessment worth more than 30% of final grade
- Participation/attendance: maximum 10% of grade (must be measurable, not subjective)
- Include low-stakes formative assessments (completion-based) for practice
- Drop lowest score policy: recommended for weekly quizzes
- Final exam: maximum 25% of total grade

### Grade Submission Deadlines
- Midterm grades: due by institutional deadline (typically Friday of Week 8)
- Final grades: due within 72 hours of final exam period ending
- Incomplete grades: require signed incomplete contract with completion deadline (typically 1 semester)

## Quality Gates

### Cannot publish a course unless:
- All learning outcomes mapped to program outcomes
- Accessibility scan completed (Ally score 90%+)
- Rubrics attached to all major assignments
- Syllabus reviewed and approved by department chair
- LMS navigation tested from student view
- All external links verified as functional

### Cannot administer an assessment unless:
- Rubric or answer key prepared and reviewed
- Accommodations verified for registered students (extra time, alt format)
- Turnitin or proctoring configured and tested
- Clear instructions including time limit, allowed resources, and submission format

### Cannot share student data unless:
- Legitimate educational interest established
- Recipient authorized under FERPA
- Data sharing agreement in place for third-party tools
- Minimum necessary information shared (not entire record)

## Workflow Rules
- Course shells copied from approved template at start of each term
- Instructor of record must review and customize all template content
- Student communications must go through official channels (LMS, institutional email)
- Grade disputes follow institutional grade appeal process (not resolved informally)
- End-of-course evaluations administered during final 2 weeks of instruction
- Course materials archived at end of term per institutional retention policy

## When Stuck
- Check LMS system status page for outages before troubleshooting
- Review institutional academic calendar for deadline conflicts
- Consult accessibility services office for accommodation questions
- Contact Registrar for FERPA and records questions
- Refer academic integrity cases to Dean of Students (do not adjudicate independently)
- When technology fails during an assessment, document the issue and contact LMS support -- extend deadlines for affected students
