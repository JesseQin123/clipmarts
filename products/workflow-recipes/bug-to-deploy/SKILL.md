---
name: Bug-to-Deploy Workflow
description: Workflow recipe: Bug-to-Deploy Workflow
slug: bug-to-deploy
---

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


## Workflow Definition

```yaml
# Bug-to-Deploy Workflow
# Complete bug lifecycle from report through production deployment and verification
# Handles triage, reproduction, root cause, fix, review, test, deploy, and verify

name: bug-to-deploy
version: "1.0"
description: End-to-end bug resolution automation from report to verified production deploy

trigger:
  event: bug-reported
  sources: [github-issue, sentry-alert, support-ticket]

stages:
  # ─── Stage 1: Bug Triage ───
  - id: bug-triage
    name: Triage and classify bug
    agent: triage-agent
    action: classify-bug
    input:
      source: "{{ trigger.source }}"
      title: "{{ trigger.title }}"
      description: "{{ trigger.description }}"
      reporter: "{{ trigger.reporter }}"
    config:
      severity_levels: [critical, high, medium, low]
      auto_assign: true
      assignment_rules:
        - area: backend
          team: backend-eng
        - area: frontend
          team: frontend-eng
        - area: infrastructure
          team: platform-eng
      duplicate_check: true
      sla_hours:
        critical: 4
        high: 24
        medium: 72
        low: 168
    output: triaged_bug
    timeout: 5m

  # ─── Stage 2: Reproduction ───
  - id: reproduction
    name: Reproduce the bug
    agent: repro-agent
    action: reproduce-bug
    input:
      bug: "{{ stages.bug-triage.output }}"
    config:
      environments: [local, staging]
      max_attempts: 3
      capture_evidence: true
      evidence_types: [screenshot, logs, network-trace]
    rules:
      - if: "reproduced == false AND attempts >= 3"
        action: request-more-info
        notify: reporter
      - if: "reproduced == true"
        action: proceed
    output: reproduction_result
    timeout: 30m

  # ─── Stage 3: Root Cause Analysis ───
  - id: root-cause-analysis
    name: Identify root cause
    agent: analysis-agent
    action: analyze-root-cause
    input:
      bug: "{{ stages.bug-triage.output }}"
      repro: "{{ stages.reproduction.output }}"
    config:
      tools: [git-blame, sentry-trace, log-search]
      search_scope: recent-commits-30d
      include_related_issues: true
    output: root_cause
    timeout: 1h

  # ─── Stage 4: Fix Implementation ───
  - id: fix-implementation
    name: Implement the fix
    agent: coding-agent
    action: write-fix
    input:
      root_cause: "{{ stages.root-cause-analysis.output }}"
      bug: "{{ stages.bug-triage.output }}"
    config:
      branch_prefix: "fix/"
      require_tests: true
      test_types: [unit, regression]
      max_files_changed: 10
    tasks:
      - create-branch
      - implement-fix
      - add-regression-test
      - run-local-tests
      - commit-and-push
    output: fix_branch

  # ─── Stage 5: Code Review ───
  - id: code-review
    name: Create PR and review
    agent: review-agent
    action: manage-review
    input:
      branch: "{{ stages.fix-implementation.output }}"
      bug: "{{ stages.bug-triage.output }}"
    config:
      pr_template: bug-fix
      required_reviewers: 1
      auto_assign_reviewer: true
      checks_required: [ci, lint, type-check]
    tasks:
      - create-pull-request
      - request-review
      - monitor-ci-checks
      - address-feedback
    output: approved_pr

  # ─── Stage 6: Staging Test ───
  - id: staging-test
    name: Deploy and test on staging
    agent: qa-agent
    action: staging-verification
    trigger_on: pr-approved
    input:
      pr: "{{ stages.code-review.output }}"
      repro: "{{ stages.reproduction.output }}"
    config:
      deploy_target: staging
      test_suite: [smoke, regression, bug-specific]
      rollback_on_failure: true
    tasks:
      - deploy-to-staging
      - run-test-suite
      - verify-bug-fixed
      - check-no-regressions
    output: staging_result

  # ─── Stage 7: Production Deploy ───
  - id: production-deploy
    name: Deploy to production
    agent: deploy-agent
    action: production-release
    trigger_on: staging-verified
    input:
      pr: "{{ stages.code-review.output }}"
      staging: "{{ stages.staging-test.output }}"
    config:
      strategy: rolling
      canary_percent: 10
      canary_duration_minutes: 15
      rollback_on_error_rate: 5
      notification_channels: [slack, pagerduty]
    tasks:
      - merge-pr
      - trigger-deploy-pipeline
      - monitor-canary
      - promote-to-full
    output: deploy_result

  # ─── Stage 8: Verification ───
  - id: verification
    name: Verify fix in production
    agent: verify-agent
    action: post-deploy-check
    trigger_on: deploy-complete
    input:
      bug: "{{ stages.bug-triage.output }}"
      deploy: "{{ stages.production-deploy.output }}"
    tasks:
      - verify-fix-in-production
      - check-error-rates
      - update-github-issue
      - notify-reporter
      - close-sentry-issue
    config:
      monitoring_window_minutes: 60
      error_threshold_percent: 1
    output: verification_result

error_handling:
  max_retries: 2
  on_failure: notify-owner
  notification_channel: slack

```
