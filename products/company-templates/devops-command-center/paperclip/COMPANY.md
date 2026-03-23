---
schema: agentcompanies/v1
kind: company
slug: devops-command-center
name: Devops Command Center
description: DevOps/SRE ops center with deployments, incident response, log analysis, metrics, capacity planning, security scanning, and runbook automation
agents: [deploy-manager, incident-responder, log-analyzer, metric-alerter, capacity-planner, security-scanner, runbook-executor, sre-manager]
---

# DevOps Command Center Template

A complete 8-agent DevOps/SRE operations center for Paperclip. Automates deployments, incident response, log analysis, metric monitoring, capacity planning, security scanning, and runbook execution.

## What's Included

```
company.yaml                    # Main org config with all 8 agents
agents/
  deploy-manager.md             # Multi-stage deployment orchestration
  incident-responder.md         # Incident triage, response, and postmortem
  log-analyzer.md               # Log parsing, pattern detection, root cause
  metric-alerter.md             # Continuous metric monitoring and alerting
  capacity-planner.md           # Infrastructure forecasting and cost optimization
  security-scanner.md           # Vulnerability and misconfiguration scanning
  runbook-executor.md           # Automated operational runbook execution
  sre-manager.md                # SLO management and production change approval
workflows/
  deploy-pipeline.yaml          # Staging to canary to production deployment
  incident-response.yaml        # Alert through investigation to postmortem
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r devops-command-center/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. Configure monitoring integrations in `metric-alerter` and PagerDuty settings.

4. Request your first deployment:
   ```bash
   paperclip run deploy-manager execute-deploy --input deploy-request.yaml
   ```

## Agent Pipeline

```
deploy-manager --> security-scanner
      |                |
      +-------> metric-alerter --> incident-responder --> log-analyzer
                                          |                    |
                                    runbook-executor           |
                                          |                    |
capacity-planner ----------------------------------------> sre-manager
```

## Customization

- **Deploy strategy**: Adjust `deploy-manager` canary percentage and bake time
- **Alert thresholds**: Tune `metric-alerter` metric thresholds
- **Severity levels**: Modify `incident-responder` severity matrix
- **Security scans**: Update `security-scanner` scan_types and severity threshold
- **SLO targets**: Change `sre-manager` SLO definitions

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- Monitoring system integration (Datadog, Prometheus, CloudWatch)
- PagerDuty or equivalent alerting platform (optional)
- Cloud provider credentials for capacity planning (optional)
