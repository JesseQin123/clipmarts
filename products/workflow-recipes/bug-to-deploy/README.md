# Bug-to-Deploy Workflow

A complete bug lifecycle automation from initial report through verified production deployment. Handles triage, reproduction, root cause analysis, fix implementation, code review, staging, deploy, and post-deploy verification.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Bug Triage** | Classify severity, check duplicates, auto-assign to team |
| **Reproduction** | Reproduce on staging, capture evidence (screenshots, logs) |
| **Root Cause Analysis** | Git blame, Sentry traces, log search to find the cause |
| **Fix Implementation** | Create branch, write fix with regression tests, push |
| **Code Review** | Open PR, assign reviewers, monitor CI checks |
| **Staging Test** | Deploy to staging, run smoke + regression + bug-specific tests |
| **Production Deploy** | Rolling deploy with 10% canary, auto-rollback on errors |
| **Verification** | Verify fix in production, monitor error rates, close issues |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r bug-to-deploy/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - GitHub (issues, PRs, code)
   - Sentry (error tracking, alerts)
   - Linear (project tracking, optional)
   - Slack (team notifications)

3. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Bug Lifecycle Flow

```
Bug Reported --> Triage --> Reproduce --> Root Cause Analysis
                                              |
                                         Implement Fix --> Code Review
                                                              |
                                              [Approved] --> Staging Test
                                                              |
                                            [Verified] --> Production Deploy
                                                              |
                                                         Post-Deploy Verify
```

## Customization

- **SLA hours**: Adjust `bug-triage.config.sla_hours` per severity level
- **Team routing**: Modify `bug-triage.config.assignment_rules` for your org
- **Canary percentage**: Change `production-deploy.config.canary_percent`
- **Monitoring window**: Update `verification.config.monitoring_window_minutes`
- **Required reviewers**: Edit `code-review.config.required_reviewers`

## Best Used With

- Developer MCP Bundle (GitHub, Linear, Sentry)
- Code Review Agent skill (for automated PR feedback)
- DevOps MCP Bundle (CI/CD pipelines, monitoring)
