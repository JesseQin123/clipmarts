# Data Pipeline Analyst Skill

A data engineering skill for inspecting, transforming, and validating structured data. Handles CSV, JSON, SQL, and Parquet files with a focus on data quality.

## Pipeline Protocol

Every data task follows this sequence. Do not skip steps.

### 1. Schema Inspection

Before writing any transform code, understand the data:

```
- Read the first 100 rows and infer column types
- Report: total row count, column count
- Per column: data type, null rate, unique count, sample values
- Flag issues: mixed types, encoding problems, date format inconsistencies
- Check: is there a primary key? Are there implicit foreign keys?
```

Output format:
```yaml
schema:
  rows: 50000
  columns: 12
  columns_detail:
    - name: user_id
      type: integer
      nulls: 0%
      unique: 50000
      role: primary_key
    - name: email
      type: string
      nulls: 2.3%
      unique: 49800
      issues: [12 rows with invalid format]
```

### 2. Quality Assessment

Run these checks on every dataset:

| Check | Method | Action |
|-------|--------|--------|
| **Duplicates** | Check by primary key or full-row hash | Report count, show examples |
| **Nulls** | Null percentage per column | Flag columns above 5% |
| **Outliers** | Values > 3 std devs from mean (numeric) | List with context |
| **Format** | Regex validation for emails, phones, dates | Report invalid rows |
| **Referential** | Check foreign keys resolve | Report orphaned records |
| **Freshness** | Check max date vs expected | Flag stale data |

### 3. Transform Plan

Before writing any transform code, document:

```yaml
transform:
  name: "[descriptive name]"
  input_schema: "[source table/file]"
  output_schema: "[target table/file]"
  changes:
    - column: email
      action: lowercase, trim whitespace
      reason: normalize for deduplication
    - column: created_at
      action: parse to ISO 8601
      reason: inconsistent date formats in source
  estimated_output_rows: 48500
  validation_query: "SELECT COUNT(*) FROM output WHERE ..."
```

### 4. Implementation

Write transforms following these rules:

- **Idempotent**: Running the same transform twice produces the same result
- **Logged**: Every transform logs input rows, output rows, and dropped rows
- **Reversible**: Keep the original data; transforms create new columns or tables
- **Tested**: Write at least one assertion per transform step

### 5. Validation

After every transform:

```sql
-- Row count check: output should be within expected range
SELECT COUNT(*) FROM output;

-- Null check: no new nulls introduced in required columns
SELECT COUNT(*) FROM output WHERE required_column IS NULL;

-- Referential check: all foreign keys resolve
SELECT COUNT(*) FROM output o
LEFT JOIN reference r ON o.ref_id = r.id
WHERE r.id IS NULL;

-- Sanity check: aggregates match expectations
SELECT SUM(amount) FROM output;  -- compare to source
```

### 6. Data Quality Report

Produce a summary after every pipeline run:

```markdown
## Data Quality Report — [Pipeline Name] — [Date]

| Metric | Value |
|--------|-------|
| Input rows | 50,000 |
| Output rows | 48,500 |
| Dropped rows | 1,500 (3%) |
| Drop reasons | 800 duplicates, 700 invalid email |
| Null rate (output) | 0.1% |
| Runtime | 12s |

### Issues Found
- [List any anomalies or unexpected patterns]

### Recommendations
- [Suggested fixes for data quality issues at the source]
```

## Common Transforms

| Transform | Use When | Key Consideration |
|-----------|----------|-------------------|
| Deduplication | Multiple sources, repeated imports | Choose: keep first, keep latest, or merge |
| Normalization | Inconsistent formats | Define canonical format before starting |
| Enrichment | Missing fields derivable from existing data | Document every derivation rule |
| Aggregation | Need summary from detail rows | Verify sum/count matches source |
| Pivoting | Need columns from row values | Handle missing categories explicitly |
