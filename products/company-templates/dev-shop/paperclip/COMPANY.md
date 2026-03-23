---
schema: agentcompanies/v1
kind: company
slug: ai-dev-shop
name: Ai Dev Shop
description: Autonomous software development agency with triage, coding, review, and deployment
agents: [project-manager, tech-lead, frontend-dev, backend-dev, devops-engineer, qa-tester, code-reviewer, documentation-writer, security-auditor]
---

# AI Development Shop Template

A 9-agent software development agency for Paperclip. Handles everything from issue triage to production deployment.

## Agents

| Agent | Role | Upstream |
|-------|------|----------|
| **project-manager** | Sprint planning, velocity tracking | -- |
| **tech-lead** | Solution design, architecture decisions | project-manager |
| **frontend-dev** | UI components, client-side logic | tech-lead |
| **backend-dev** | APIs, services, database migrations | tech-lead |
| **devops-engineer** | CI/CD, infrastructure, deployments | -- (trigger-based) |
| **qa-tester** | Integration tests, regression testing | frontend-dev, backend-dev |
| **code-reviewer** | PR review for bugs, security, quality | frontend-dev, backend-dev |
| **documentation-writer** | API docs, ADRs, README updates | tech-lead, code-reviewer |
| **security-auditor** | Vulnerability scanning, dependency audit | -- (scheduled + PR-based) |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r dev-shop/ ~/.paperclip/companies/
   ```

2. Load the company:
   ```bash
   paperclip company load company.yaml
   ```

3. Connect MCP servers for GitHub and Linear (see your MCP config).

4. Start the first sprint:
   ```bash
   paperclip run project-manager plan-weekly-sprint
   ```

## Workflow: Issue to Deploy

```
project-manager --> tech-lead --> frontend-dev / backend-dev
                                        |
                                   qa-tester --> code-reviewer --> devops-engineer
                                                      |
                                              documentation-writer
```

## Customization

- **Test framework**: Change `test_framework` in agent configs (default: vitest)
- **Branch naming**: Update `branch_prefix` for your convention
- **Security thresholds**: Adjust `security-auditor` block levels
- **Sprint cadence**: Modify project-manager cron schedules

## Requirements

- Paperclip v0.1+ or Claude Code
- GitHub MCP server (for PRs and issues)
- Linear MCP server (for project tracking, optional)
