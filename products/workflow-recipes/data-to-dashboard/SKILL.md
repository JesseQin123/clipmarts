---
name: Data-to-Dashboard Workflow
description: Workflow recipe: Data-to-Dashboard Workflow
slug: data-to-dashboard
---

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


## Workflow Definition

```yaml
# Data-to-Dashboard Workflow
# End-to-end data analytics pipeline from source connection through published dashboard
# Supports multiple data sources, automated ETL, quality checks, and scheduled refresh

name: data-to-dashboard
version: "1.0"
description: Automate the full analytics pipeline from raw data source to published interactive dashboard
industry: data-analytics

triggers:
  - type: manual
    label: Create new dashboard from data source
  - type: webhook
    source: data-catalog
    event: new-dataset-registered
  - type: schedule
    cron: "0 6 * * 1"  # Weekly Monday 6 AM for refresh cycles

config:
  supported_sources: [postgresql, mysql, snowflake, bigquery, s3-csv, api-endpoint, google-sheets]
  output_platforms: [metabase, superset, looker, streamlit]
  default_refresh_interval: 6h

stages:
  # --- Stage 1: Data Source Connection ---
  - id: source-connection
    name: Connect and authenticate to data source
    agent: connector-agent
    skill: data-source-connect
    action: establish-connection
    input:
      source_type: "{{ trigger.source_type }}"
      connection_config: "{{ trigger.connection_config }}"
    config:
      test_connection: true
      ssl_required: true
      credential_store: vault
      connection_pool_size: 5
      timeout_seconds: 30
    rules:
      - if: "connection_test == 'failed'"
        action: retry-with-diagnostics
        notify: data-engineer
      - if: "connection_test == 'passed'"
        action: proceed
    output: connection_handle
    timeout: 5m

  # --- Stage 2: Schema Discovery ---
  - id: schema-discovery
    name: Discover and catalog data schema
    agent: discovery-agent
    skill: schema-introspection
    action: discover-schema
    input:
      connection: "{{ stages.source-connection.output }}"
    config:
      profile_data: true
      sample_size: 10000
      detect_types: true
      detect_relationships: true
      detect_pii: true
      catalog_output: true
      statistics:
        - row_count
        - null_percentage
        - unique_count
        - min_max_values
        - distribution_shape
    output: schema_profile
    timeout: 15m

  # --- Stage 3: ETL Pipeline ---
  - id: etl-pipeline
    name: Extract, transform, and load data
    agent: etl-agent
    skill: data-transformation
    action: build-and-run-pipeline
    input:
      connection: "{{ stages.source-connection.output }}"
      schema: "{{ stages.schema-discovery.output }}"
    config:
      transformations:
        - type: deduplicate
          strategy: latest-record
        - type: normalize
          actions: [trim-whitespace, standardize-dates, unify-nulls]
        - type: enrich
          actions: [derive-calculated-fields, add-timestamps]
        - type: aggregate
          actions: [build-summary-tables, pre-compute-metrics]
      staging_format: parquet
      partitioning: auto
      incremental_support: true
      lineage_tracking: true
    output: transformed_dataset
    timeout: 30m

  # --- Stage 4: Data Quality Checks ---
  - id: quality-checks
    name: Validate data quality and integrity
    agent: quality-agent
    skill: data-quality-validation
    action: run-quality-suite
    input:
      dataset: "{{ stages.etl-pipeline.output }}"
      schema: "{{ stages.schema-discovery.output }}"
    config:
      checks:
        - type: completeness
          threshold: 95
          action_on_fail: warn
        - type: uniqueness
          columns: primary_keys
          action_on_fail: block
        - type: consistency
          rules: [referential-integrity, cross-field-validation]
          action_on_fail: warn
        - type: freshness
          max_staleness_hours: 24
          action_on_fail: warn
        - type: accuracy
          rules: [range-validation, format-validation]
          action_on_fail: block
      generate_report: true
      store_metrics: true
    rules:
      - if: "blocking_failures > 0"
        action: halt-pipeline
        notify: data-engineer
      - if: "warnings > 5"
        action: proceed-with-alert
        notify: data-analyst
      - if: "all_passed"
        action: proceed
    output: quality_report
    timeout: 10m

  # --- Stage 5: Visualization Generation ---
  - id: visualization
    name: Generate charts and visualizations
    agent: viz-agent
    skill: chart-builder
    action: generate-visualizations
    input:
      dataset: "{{ stages.etl-pipeline.output }}"
      schema: "{{ stages.schema-discovery.output }}"
      quality: "{{ stages.quality-checks.output }}"
    config:
      auto_detect_charts: true
      chart_types: [bar, line, area, scatter, heatmap, pie, table, kpi-card]
      analysis_types:
        - trend-over-time
        - category-comparison
        - distribution-analysis
        - correlation-matrix
        - top-n-ranking
      styling:
        theme: dark-modern
        color_palette: accessible
        responsive: true
      interactivity: [filter, drill-down, cross-filter, tooltip]
      max_charts: 12
    output: visualization_set
    timeout: 15m

  # --- Stage 6: Dashboard Assembly and Publishing ---
  - id: dashboard-publish
    name: Assemble and publish dashboard
    agent: dashboard-agent
    skill: dashboard-builder
    action: assemble-and-publish
    input:
      visualizations: "{{ stages.visualization.output }}"
      dataset: "{{ stages.etl-pipeline.output }}"
      quality: "{{ stages.quality-checks.output }}"
    config:
      layout: auto-grid
      sections:
        - name: Executive Summary
          charts: [kpi-cards, trend-line]
        - name: Detailed Analysis
          charts: [comparison-bars, distribution, heatmap]
        - name: Data Quality
          charts: [quality-scorecard]
      features:
        - global-date-filter
        - export-to-pdf
        - embed-link
        - share-permissions
      publishing:
        platform: "{{ trigger.output_platform | default: 'metabase' }}"
        access: team
        embed_enabled: true
    output: published_dashboard
    timeout: 10m

  # --- Stage 7: Scheduled Refresh Setup ---
  - id: refresh-setup
    name: Configure automated data refresh
    agent: scheduler-agent
    skill: refresh-scheduling
    action: configure-refresh
    input:
      dashboard: "{{ stages.dashboard-publish.output }}"
      connection: "{{ stages.source-connection.output }}"
      etl: "{{ stages.etl-pipeline.output }}"
    config:
      refresh_interval: "{{ trigger.refresh_interval | default: '6h' }}"
      refresh_type: incremental
      full_refresh_schedule: weekly
      quality_check_on_refresh: true
      alert_on_data_drift: true
      drift_threshold_percent: 20
      retry_on_failure: true
      max_retries: 3
    tasks:
      - create-refresh-schedule
      - configure-failure-alerts
      - setup-drift-detection
      - enable-monitoring
    output: refresh_config
    timeout: 5m

error_handling:
  max_retries: 2
  on_failure: notify-data-team
  notification_channel: slack
  on_quality_failure:
    action: quarantine-dataset
    notify: data-engineer
  on_source_unavailable:
    action: serve-cached-data
    notify: data-engineer
    cache_max_age_hours: 48

notifications:
  channels:
    - type: slack
      target: "#data-team"
      events: [pipeline-complete, quality-failure, dashboard-published]
    - type: email
      target: stakeholders
      events: [dashboard-published, refresh-failed]
    - type: webhook
      target: monitoring-service
      events: [pipeline-started, pipeline-complete, pipeline-failed, refresh-complete]

```
