---
schema: agentcompanies/v1
kind: company
slug: data-analytics-bureau
name: Data Analytics Bureau
description: Full data analytics pipeline with collection, schema analysis, queries, visualizations, reports, anomaly detection, and pipeline monitoring
agents: [data-collector, schema-analyzer, query-builder, visualization-designer, report-writer, anomaly-detector, pipeline-monitor, analytics-manager]
---

# Data Analytics Bureau Template

A complete 8-agent data analytics operation for Paperclip. Full-stack analytics from data collection through schema analysis, querying, visualization, reporting, anomaly detection, and pipeline monitoring.

## What's Included

```
company.yaml                    # Main org config with all 8 agents
agents/
  data-collector.md             # Multi-source data ingestion
  schema-analyzer.md            # Schema inference and drift detection
  query-builder.md              # SQL generation and optimization
  visualization-designer.md     # Chart design and dashboard layout
  report-writer.md              # Narrative data reports and insights
  anomaly-detector.md           # Statistical anomaly detection
  pipeline-monitor.md           # Pipeline health and job tracking
  analytics-manager.md          # Report approval and data strategy
workflows/
  data-to-insight.yaml          # End-to-end analytics pipeline
  anomaly-alert.yaml            # Real-time anomaly detection and alerting
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r data-analytics-bureau/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. Configure data source connections in `data-collector` settings.

4. Submit your first analysis request:
   ```bash
   paperclip run data-collector start-collection --input source-config.yaml
   ```

## Agent Pipeline

```
data-collector --> schema-analyzer --> query-builder --> visualization-designer --> report-writer
      |                                                                                |
      +----------> anomaly-detector --------------------------------------------> analytics-manager
      |
pipeline-monitor
```

## Customization

- **Data sources**: Configure `data-collector` source connections
- **SQL dialects**: Update `query-builder` dialects list
- **Chart tools**: Modify `visualization-designer` tools config
- **Anomaly sensitivity**: Adjust `anomaly-detector` sensitivity setting
- **Monitoring interval**: Change `pipeline-monitor` check_interval

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- Database credentials for query execution
- API keys for data source access (optional)
