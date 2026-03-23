---
name: DevOps/SRE Config
description: Claude Code configuration: DevOps/SRE Config
slug: devops-sre-config
---

# CLAUDE.md -- DevOps/SRE Config

## Team Context
DevOps and Site Reliability Engineering team managing infrastructure, deployments, and service reliability. All changes follow change management processes. Uptime is the priority.

## Commands
- `terraform plan` -- preview infrastructure changes
- `terraform apply` -- apply infrastructure changes (requires approval)
- `kubectl get pods -A` -- check pod status across namespaces
- `helm upgrade --dry-run` -- preview Helm chart changes
- `make deploy-staging` -- deploy to staging environment
- `make deploy-production` -- deploy to production (requires approval)

## Incident Severity Levels

### SEV1 -- Critical (Response: 5 minutes)
- Complete production outage or data loss
- Security breach confirmed
- Revenue-impacting failure
- All hands on deck, executive notification required
- Communication: status page update within 15 minutes, customer email within 1 hour

### SEV2 -- Major (Response: 15 minutes)
- Partial outage, significant user impact
- Core feature degraded without workaround
- SLO breach in progress
- Dedicated incident team, on-call engineers paged
- Communication: status page update within 30 minutes

### SEV3 -- Minor (Response: 1 hour)
- Non-critical feature impacted
- Performance degradation within SLO but trending toward breach
- Elevated error rates with functional workarounds
- Assigned owner, handled during business hours
- Communication: internal Slack notification

### SEV4 -- Low (Response: next business day)
- Cosmetic issues, non-user-facing bugs
- Monitoring gaps, documentation updates
- Technical debt items
- Normal ticket queue

## Change Management (RFC Process)

All production changes require a Request for Change:

### RFC Template
```
## Change Request
- Title: [descriptive title]
- Author: [name]
- Reviewers: [at least 2]
- Risk Level: [Low / Medium / High / Critical]
- Rollback Plan: [specific steps to revert]

## What
[Description of the change]

## Why
[Business justification and expected outcome]

## How
[Technical implementation details]

## Testing
[How this was validated in staging]

## Blast Radius
- Services affected: [list]
- Users affected: [scope]
- Regions affected: [list]

## Schedule
- Deploy window: [date and time, UTC]
- Expected duration: [minutes]
- Freeze periods to avoid: [list]
```

### Change Approval Rules
- Low risk: 1 peer review, deploy anytime
- Medium risk: 2 peer reviews, deploy during business hours
- High risk: 2 peer reviews + SRE lead approval, deploy during maintenance window
- Critical risk: full team review + VP approval, scheduled maintenance window with customer notification

## Monitoring Conventions

### SLI (Service Level Indicators)
Define measurable indicators for every service:
- **Availability**: percentage of successful requests (HTTP 2xx/3xx)
- **Latency**: p50, p95, and p99 response times
- **Error rate**: percentage of 5xx responses
- **Throughput**: requests per second

### SLO (Service Level Objectives)
Set targets for each SLI:
```
Service: api-gateway
- Availability: 99.95% over 30-day rolling window
- Latency (p99): < 500ms
- Error rate: < 0.1%

Service: background-worker
- Success rate: 99.9%
- Processing latency (p95): < 30s
```

### Alerting Rules
- Alert on SLO burn rate, not raw thresholds
- Page on-call only for SEV1 and SEV2 conditions
- Slack notifications for SEV3 and below
- Every alert must have a linked runbook -- no alert without a runbook
- Suppress flapping alerts (require sustained condition for 5+ minutes before firing)

## Runbook Standards

Every runbook follows this template:

```
## Runbook: [Alert/Scenario Name]
- Last updated: [date]
- Owner: [team/person]
- Alert: [link to alert definition]

## Symptoms
[What the operator will see -- dashboard links, log queries, error messages]

## Diagnosis
1. [Step-by-step investigation commands]
2. [What each result means]
3. [Decision tree: if X then Y, if Z then W]

## Mitigation
1. [Immediate steps to restore service]
2. [Specific commands with placeholders for environment-specific values]

## Escalation
- If not resolved in [X minutes], escalate to [team/person]
- Emergency contacts: [list]

## Root Cause Follow-Up
- File a post-mortem if SEV1/SEV2
- Create tickets for underlying fixes
```

## On-Call Procedures

- Rotation: weekly, handoff on Mondays at 10:00 UTC
- Primary and secondary on-call for every service
- Acknowledge pages within 5 minutes (SEV1) or 15 minutes (SEV2)
- On-call engineer has authority to roll back any deployment without additional approval
- Document all on-call actions in the incident channel
- On-call handoff includes: active incidents, recent deployments, known issues

## Deployment Checklist

Before every production deployment:
- [ ] All tests pass in CI (unit, integration, E2E)
- [ ] Security scan clean (no critical/high vulnerabilities)
- [ ] Change request approved per risk level
- [ ] Staging deployment validated (smoke tests pass)
- [ ] Rollback plan documented and tested
- [ ] Monitoring dashboards open during deploy
- [ ] On-call engineer aware of the deployment
- [ ] Deploy during approved maintenance window (for high/critical risk)

## Rollback Criteria

Trigger an immediate rollback if ANY of the following occur within 30 minutes of deployment:
- Error rate increases by 2x or more over baseline
- p99 latency exceeds 2x the SLO target
- Any SEV1 or SEV2 alert fires
- Health check endpoints return unhealthy status
- Customer-reported issues spike

Rollback procedure:
1. Announce rollback in the deployment channel
2. Execute rollback (revert deployment, not a forward fix under pressure)
3. Verify service recovery via health checks and dashboards
4. Post a brief summary of what happened and why

## When Stuck

- Check the runbook for the affected service
- Review recent deployments: `git log --oneline --since="2 hours ago"`
- Check resource utilization: CPU, memory, disk, network
- Look for upstream dependency issues before assuming it is your service
- When in doubt, roll back first and investigate second
