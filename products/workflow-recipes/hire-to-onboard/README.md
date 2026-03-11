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
