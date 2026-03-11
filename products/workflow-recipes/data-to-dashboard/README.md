# Data-to-Dashboard Workflow

A complete data analytics automation from raw data source connection through published, auto-refreshing interactive dashboard. Supports SQL databases, cloud warehouses, APIs, and flat files.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Source Connection** | Authenticate and test connection to PostgreSQL, Snowflake, BigQuery, S3, or APIs |
| **Schema Discovery** | Profile data structure, detect types and relationships, identify PII |
| **ETL Pipeline** | Deduplicate, normalize, enrich, and aggregate with lineage tracking |
| **Data Quality Checks** | Validate completeness, uniqueness, consistency, freshness, and accuracy |
| **Visualization** | Auto-detect optimal chart types, generate interactive visualizations |
| **Dashboard Publishing** | Assemble layout, configure filters, publish with access controls |
| **Scheduled Refresh** | Set up incremental refresh, drift detection, and failure alerts |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r data-to-dashboard/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - Database Connector (PostgreSQL, MySQL, Snowflake, BigQuery)
   - Object Storage (S3, GCS for flat files)
   - Dashboard Platform (Metabase, Superset, Looker, or Streamlit)
   - Slack (team notifications)
   - Vault (credential storage)

3. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Analytics Pipeline Flow

```
Data Source --> Schema Discovery --> ETL Pipeline --> Quality Checks
                                                          |
                                              [Pass] --> Visualizations --> Dashboard Publish
                                                                                  |
                                                                          Scheduled Refresh
```

## Customization

- **Data sources**: Add connection configs for your specific databases in trigger params
- **Quality thresholds**: Adjust `quality-checks.config.checks[].threshold` for your tolerance
- **Chart types**: Modify `visualization.config.chart_types` to include or exclude chart styles
- **Refresh interval**: Change `refresh-setup.config.refresh_interval` (default 6h)
- **Dashboard platform**: Set `trigger.output_platform` to your preferred tool
- **Drift detection**: Tune `refresh-setup.config.drift_threshold_percent` for sensitivity
- **ETL transforms**: Add custom transformations in `etl-pipeline.config.transformations`

## Expected Outputs

- Connected and profiled data source with schema catalog
- Clean, transformed dataset in staging format (Parquet)
- Data quality report with pass/fail metrics
- Interactive dashboard with filters, drill-downs, and export
- Automated refresh schedule with alerting
- Data lineage trail from source to visualization

## Best Used With

- Data Engineering MCP Bundle (database connectors, S3, warehouses)
- SQL Agent skill (for custom query generation)
- Data Catalog Agent skill (for metadata management)
