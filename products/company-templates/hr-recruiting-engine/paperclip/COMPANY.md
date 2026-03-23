---
schema: agentcompanies/v1
kind: company
slug: hr-recruiting-engine
name: Hr Recruiting Engine
description: End-to-end recruiting pipeline with job posting, resume screening, interview scheduling, candidate scoring, offer drafting, and onboarding
agents: [job-poster, resume-screener, interview-scheduler, candidate-scorer, offer-drafter, onboarding-coordinator, culture-matcher, hr-manager]
---

# HR Recruiting Engine Template

A complete 8-agent recruiting operation for Paperclip. Automates the full hiring lifecycle from job posting through resume screening, interviews, offers, and onboarding with built-in EEOC compliance.

## What's Included

```
company.yaml                    # Main org config with all 8 agents
agents/
  job-poster.md                 # Job description creation and distribution
  resume-screener.md            # Bias-aware resume parsing and scoring
  interview-scheduler.md        # Multi-round interview coordination
  candidate-scorer.md           # Composite scoring and candidate ranking
  offer-drafter.md              # Compensation benchmarking and offer letters
  onboarding-coordinator.md     # 90-day onboarding checklist management
  culture-matcher.md            # Values alignment and team fit assessment
  hr-manager.md                 # Pipeline oversight and offer approval
workflows/
  hire-to-onboard.yaml          # Full cycle: requisition to onboarding
  candidate-pipeline.yaml       # Weekly pipeline review and optimization
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r hr-recruiting-engine/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. (Optional) Connect job board APIs in `job-poster` and calendar APIs in `interview-scheduler`.

4. Submit your first requisition:
   ```bash
   paperclip run job-poster create-posting --input requisition.yaml
   ```

## Agent Pipeline

```
job-poster --> resume-screener --> interview-scheduler --> candidate-scorer
                    |                                          |
              culture-matcher ---------------------------------+
                                                               |
                                                          offer-drafter --> onboarding-coordinator
                                                               |
                                                          hr-manager
```

## Customization

- **Screening threshold**: Adjust `resume-screener` min_match_score
- **Interview rounds**: Modify `interview-scheduler` interview_rounds
- **Scoring weights**: Change `candidate-scorer` dimension weights
- **Onboarding checkpoints**: Update `onboarding-coordinator` checkpoint schedule

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- Job board API credentials for posting distribution (optional)
- Calendar API access for interview scheduling (optional)
