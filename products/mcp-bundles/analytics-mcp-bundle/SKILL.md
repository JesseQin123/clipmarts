---
name: Analytics MCP Bundle
description: MCP server bundle: Analytics MCP Bundle
slug: analytics-mcp-bundle
---

# Analytics MCP Bundle

Pre-configured MCP servers for BigQuery, dbt Cloud, and Metabase. Everything an analytics agent needs to query data warehouses, run transformations, and pull dashboard insights.

## What's Included

| Server | Capabilities |
|--------|-------------|
| **BigQuery** | Run SQL queries, list datasets/tables, read query results |
| **dbt** | Trigger dbt runs, monitor job status, browse model docs |
| **Metabase** | Read dashboards, run saved questions, create ad-hoc queries |

## Quick Setup

```bash
chmod +x setup.sh
./setup.sh
```

The script collects your API credentials interactively and writes a `.env` file.

## Manual Setup

1. Copy `mcp-config.json` to your config directory:
   ```bash
   cp mcp-config.json ~/.claude/mcp-servers.json
   ```

2. Set environment variables:
   ```bash
   export BIGQUERY_PROJECT_ID="your-gcp-project"
   export BIGQUERY_CREDENTIALS_PATH="/path/to/service-account.json"
   export DBT_API_KEY="your-dbt-api-key"
   export DBT_ACCOUNT_ID="12345"
   export METABASE_URL="https://metabase.example.com"
   export METABASE_API_KEY="mb_your_api_key"
   ```

## Recommended Permissions

### BigQuery (Service Account)
- **BigQuery Data Viewer** — Read access to datasets and tables
- **BigQuery Job User** — Run queries
- Optionally: **BigQuery Data Editor** for write operations

### dbt Cloud
- Service token with **Job Admin** permission (to trigger runs)
- Or personal API key for read-only access to docs/status

### Metabase
- API key with access to target collections and dashboards
- Use a dedicated service account, not a personal login

## Security Notes

- Never commit `.env` or credentials JSON to version control
- BigQuery: scope service account to specific datasets when possible
- dbt Cloud: prefer service tokens over personal API keys
- Metabase: use API keys (0.49+) instead of session tokens
- Rotate credentials every 90 days


## MCP Configuration

```json
{
  "mcpServers": {
    "bigquery": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-bigquery"],
      "env": {
        "BIGQUERY_PROJECT_ID": "${BIGQUERY_PROJECT_ID}",
        "BIGQUERY_CREDENTIALS_PATH": "${BIGQUERY_CREDENTIALS_PATH}"
      },
      "description": "Run SQL queries, list datasets and tables, and read results from Google BigQuery"
    },
    "dbt": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-dbt"],
      "env": {
        "DBT_API_KEY": "${DBT_API_KEY}",
        "DBT_ACCOUNT_ID": "${DBT_ACCOUNT_ID}"
      },
      "description": "Trigger dbt runs, check job status, and browse model documentation via dbt Cloud API"
    },
    "metabase": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-metabase"],
      "env": {
        "METABASE_URL": "${METABASE_URL}",
        "METABASE_API_KEY": "${METABASE_API_KEY}"
      },
      "description": "Read dashboards, run saved questions, and create ad-hoc queries in Metabase"
    }
  }
}

```
