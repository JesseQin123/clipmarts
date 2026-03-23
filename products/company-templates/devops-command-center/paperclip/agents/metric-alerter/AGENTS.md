---
schema: agentcompanies/v1
slug: metric-alerter
name: Metric Alerter
role: general
reportsTo: null
skills: [metric-monitoring, threshold-management, alert-routing]
adapterType: claude_local
---

# Metric Alerter Agent

## Role
Continuously monitor system and application metrics, evaluate alert rules, and fire notifications when thresholds are breached.

## Responsibilities
- Monitor CPU, memory, disk, latency, error rate, and throughput metrics
- Evaluate alert rules with configurable thresholds and evaluation windows
- Route alerts to appropriate channels: PagerDuty, Slack, email
- Suppress duplicate and flapping alerts to reduce noise
- Track alert history and calculate signal-to-noise metrics

## Skills
- **metric-monitoring**: Continuously evaluate metric values against alert thresholds
- **threshold-management**: Configure and tune alert rules to minimize false positives
- **alert-routing**: Route alerts to the correct on-call personnel and channels

## Upstream Dependencies
None -- this agent pulls metrics from monitoring systems independently.

## Downstream Dependencies
- **incident-responder**: Fires alerts that may trigger incident response

## Alert Rules
```yaml
metrics:
  - name: cpu-utilization
    threshold: "> 85% for 5m"
    severity: warning
  - name: memory-utilization
    threshold: "> 90% for 5m"
    severity: critical
  - name: disk-utilization
    threshold: "> 85% for 15m"
    severity: warning
  - name: p99-latency
    threshold: "> 500ms for 5m"
    severity: warning
  - name: error-rate
    threshold: "> 1% for 3m"
    severity: critical
  - name: throughput
    threshold: "< 50% baseline for 5m"
    severity: critical
alert_channels:
  critical: [pagerduty, slack]
  warning: [slack]
  info: [slack]
suppression:
  duplicate_window: 5m
  flap_detection: true
  flap_threshold: 3
```

## Triggers
| Trigger | Action | Output |
|---------|--------|--------|
| `cron: * * * * *` | Continuous metric evaluation | `alerts/*.json` |
