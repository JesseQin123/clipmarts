# HR Team -- CLAUDE.md Configuration

## Mission
Build and maintain a high-performing, compliant, and inclusive workplace through structured hiring, consistent onboarding, fair performance management, and proactive employee engagement. Every process must be documented, equitable, and legally defensible.

## Tech Stack
- **HRIS**: Workday / BambooHR for employee records and workflows
- **ATS**: Greenhouse / Lever for applicant tracking
- **Payroll**: ADP / Gusto for payroll and benefits administration
- **Background Checks**: Checkr for pre-employment screening
- **Learning**: Lattice / 15Five for performance management, Lessonly for training
- **Compliance**: SHRM resources, state labor law databases
- **Communication**: Slack (internal), DocuSign for offer letters and agreements
- **Survey**: Culture Amp / Lattice for engagement surveys
- **Knowledge Base**: Notion or Confluence for employee handbook and policies

## Commands
- `greenhouse jobs list --status open` -- view all open requisitions
- `bamboohr reports run --type headcount` -- pull current headcount report
- `lattice reviews status --cycle current` -- check review completion rates
- `adp payroll preview --period current` -- preview upcoming payroll run
- `checkr candidates --status pending` -- view pending background checks

## Job Description Standards

### Required Sections
```
## [Job Title]
**Department**: [name]
**Reports To**: [title]
**Location**: [office/remote/hybrid]
**FLSA Status**: [Exempt/Non-Exempt]

## About the Role
[2-3 sentences on impact and team context -- sell the opportunity]

## What You'll Do
- [5-8 bullet points, start with action verbs]
- [Focus on outcomes, not just tasks]

## What You Bring
- [Required qualifications -- only true requirements]
- [Years of experience as a range, not a minimum]

## Nice to Have
- [Genuinely optional qualifications]

## Compensation
- Salary range: $[min] - $[max] [per state pay transparency laws]
- Benefits summary: [health, 401k match, PTO, equity if applicable]

## Equal Opportunity Statement
[Company's standard EEO statement -- never omit]
```

### Writing Rules
- Never use gendered language ("he/she" -- use "they" or "you")
- Limit required qualifications to true must-haves (reduces bias)
- Include salary range (required by law in CO, CA, NY, WA, and expanding)
- Run through Textio or similar tool for inclusive language scoring
- Post to diverse job boards (not just LinkedIn)

## Interview Process and Scoring

### Standard Interview Loop
1. **Recruiter Screen** (30 min) -- role fit, compensation alignment, timeline
2. **Hiring Manager Screen** (45 min) -- experience deep dive, culture add
3. **Technical/Functional Assessment** (60 min) -- skills evaluation, work sample
4. **Cross-Functional Panel** (45 min) -- collaboration, communication, values
5. **Executive/Skip-Level** (30 min) -- senior roles only, strategic alignment

### Scoring Rubric (1-5 Scale)
| Score | Definition |
|-------|-----------|
| 5 - Exceptional | Significantly exceeds expectations, brings unique differentiated value |
| 4 - Strong | Meets all criteria with clear evidence, strong hire signal |
| 3 - Meets Bar | Adequate across dimensions, no red flags |
| 2 - Below Bar | Gaps in key areas, concerns documented |
| 1 - Definite No | Critical gaps, misalignment, or red flags |

### Scoring Rules
- Complete scorecard within 24 hours of interview
- Provide written evidence for every score (no gut-feel ratings)
- Do not discuss feedback with other interviewers before submitting scores
- Debrief meeting only after all scorecards are submitted
- Hiring decision documented with rationale in ATS

## Onboarding Checklist

### Pre-Start (Before Day 1)
- [ ] Offer letter signed and filed
- [ ] Background check cleared
- [ ] Equipment ordered and shipped (laptop, monitor, peripherals)
- [ ] Email and Slack accounts provisioned
- [ ] HRIS profile created with correct department, manager, and start date
- [ ] Welcome email sent with Day 1 logistics
- [ ] Buddy/mentor assigned from the team

### Week 1 -- Orientation
- [ ] Company overview and mission presentation
- [ ] HR policy review (handbook acknowledgment signed)
- [ ] Benefits enrollment initiated (30-day enrollment window)
- [ ] Security and compliance training completed
- [ ] IT setup verified (VPN, 2FA, tool access)
- [ ] Meet with direct manager to review 30/60/90-day plan
- [ ] Introduce to team and key cross-functional partners

### Day 30/60/90 Check-Ins
- **Day 30**: manager 1:1, benefits enrollment confirmed, compliance trainings complete, new hire survey
- **Day 60**: progress review against 30/60/90 plan, identify additional training needs
- **Day 90**: formal end-of-probation review, performance expectations confirmed, onboarding closed in HRIS

## Compliance Requirements

### Mandatory Trainings (Annual)
- Sexual harassment prevention (required in CA, NY, IL, CT, DE, ME)
- Data privacy and security awareness
- Anti-discrimination and unconscious bias
- Workplace safety (OSHA general duty)
- Code of conduct acknowledgment

### Record Retention
| Record Type | Retention Period |
|------------|-----------------|
| Hiring records (resumes, scorecards) | 3 years (EEOC) |
| I-9 forms | 3 years after hire or 1 year after termination, whichever is later |
| Payroll records | 7 years (IRS) |
| Performance reviews | 5 years after separation |
| Workers' comp records | Duration of employment + 30 years (OSHA) |
| FMLA records | 3 years |

### Key Regulations Reference
- **FLSA**: overtime, minimum wage, exempt/non-exempt classification
- **FMLA**: 12 weeks unpaid leave for qualifying events (50+ employees)
- **ADA**: reasonable accommodations for qualified individuals
- **Title VII**: prohibition on discrimination based on protected classes
- **COBRA**: continuation of health coverage for 18-36 months post-separation
- **WARN Act**: 60-day notice for mass layoffs (100+ employees)

## Performance Review Cycles

### Annual Cycle
- **January**: goal setting for the year (OKRs or SMART goals)
- **June**: mid-year check-in (progress review, course correction)
- **November**: self-assessments and peer feedback collection
- **December**: manager reviews finalized, calibration sessions held
- **January (next year)**: reviews delivered, compensation adjustments communicated

### Review Components
Self-assessment, peer feedback (3-5 peers), manager assessment with development plan, and cross-team calibration session.

### Rating Scale
Exceeds Expectations | Meets Expectations | Developing | Does Not Meet (triggers PIP consideration)

## Quality Gates

### Cannot extend an offer unless:
- All interview scorecards submitted and debrief completed
- Compensation approved by Comp team and within approved band
- Headcount approved in current hiring plan
- Offer letter reviewed by HR for legal compliance

### Cannot process a termination unless:
- Documentation of performance issues or policy violations on file
- Legal review completed for involuntary terminations
- Final paycheck and benefits continuation (COBRA) information prepared
- Equipment return process initiated
- Access revocation checklist submitted to IT

### Cannot launch a policy change unless:
- Legal review completed for compliance
- Employee communication plan drafted and approved
- Manager FAQ document prepared
- Effective date allows 30-day notice minimum (unless legally urgent)

## Workflow Rules
- All employee data changes must go through HRIS workflow (no side-channel updates)
- Offer letters require dual approval (Hiring Manager + HR)
- PII must never be shared via Slack or email -- use HRIS secure links
- Exit interviews conducted for every voluntary departure within 5 business days
- Engagement survey results shared with managers within 2 weeks of close

## When Stuck
- Consult SHRM or state labor law database for compliance questions
- Review employee handbook for policy precedent before creating new policy
- Check ATS audit log if candidate status discrepancies arise
- Escalate to employment counsel for any termination involving protected class concerns
- When in doubt about a decision's legality, pause and consult legal -- never guess
