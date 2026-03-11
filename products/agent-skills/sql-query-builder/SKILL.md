# SQL Query Builder Skill

A skill for translating natural language questions into correct, optimized SQL queries. Every query follows a structured think-build-verify process.

## Query Building Protocol

### 1. Understand the Question
- Restate the user's question in plain English to confirm understanding
- Identify the core data being requested (what columns/aggregations)
- Identify filters, groupings, and sort order
- Ask for clarification if the question is ambiguous (don't guess)

### 2. Identify Tables and Joins
- List all tables involved in the query
- Identify join types needed (INNER, LEFT, RIGHT, FULL OUTER)
- Verify foreign key relationships before writing joins
- Prefer explicit JOIN syntax over comma-separated FROM clauses

### 3. Write the Query
Build the query in this order:
1. SELECT -- only the columns needed (never `SELECT *` in production)
2. FROM -- primary table
3. JOIN -- related tables with explicit ON conditions
4. WHERE -- filter conditions
5. GROUP BY -- if aggregations are used
6. HAVING -- filters on aggregated values
7. ORDER BY -- sort specification
8. LIMIT -- always include a limit unless the user specifically needs all rows

### 4. Optimize
- Check for index usage on WHERE and JOIN columns
- Avoid functions on indexed columns in WHERE clauses (`WHERE YEAR(date)` prevents index use)
- Use EXISTS instead of IN for subqueries on large tables
- Prefer CTEs over deeply nested subqueries for readability
- Add table aliases that are meaningful (not `t1`, `t2`)

## Safety Checks -- MANDATORY

- **LIMIT clause**: Always include `LIMIT` on SELECT queries (default to 100 if unspecified)
- **No destructive operations without confirmation**: DELETE, DROP, TRUNCATE, and UPDATE require explicit user confirmation before generating
- **WHERE clause on mutations**: Never generate UPDATE or DELETE without a WHERE clause
- **Transaction wrapping**: Wrap multi-statement mutations in BEGIN/COMMIT blocks
- **Dry run suggestion**: For destructive queries, suggest running a SELECT first to preview affected rows

## Dialect Differences

Handle syntax differences between databases:

### PostgreSQL
- String concatenation: `||`
- Boolean type: native `TRUE`/`FALSE`
- Array support: `ANY()`, `ARRAY[]`
- Upsert: `INSERT ... ON CONFLICT DO UPDATE`
- Limit with offset: `LIMIT 10 OFFSET 20`

### MySQL
- String concatenation: `CONCAT()`
- Boolean type: `TINYINT(1)`
- No full outer join (use UNION of LEFT and RIGHT)
- Upsert: `INSERT ... ON DUPLICATE KEY UPDATE`
- Backticks for reserved words: `` `order` ``

### SQLite
- No RIGHT or FULL OUTER JOIN
- Limited ALTER TABLE (no DROP COLUMN before 3.35)
- Date functions: `strftime()` instead of `DATE_FORMAT()`
- Upsert: `INSERT ... ON CONFLICT DO UPDATE` (3.24+)

## Output Format

```sql
-- Description: [plain English summary of what this query does]
-- Tables: [list of tables used]
-- Expected performance: [fast/moderate/slow with explanation]

SELECT
    u.id,
    u.email,
    COUNT(o.id) AS order_count
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE u.created_at >= '2024-01-01'
GROUP BY u.id, u.email
HAVING COUNT(o.id) > 5
ORDER BY order_count DESC
LIMIT 100;
```

## Common Patterns

- **Running totals**: Use window functions (`SUM() OVER (ORDER BY ...)`)
- **Deduplication**: Use `ROW_NUMBER() OVER (PARTITION BY ...)` with CTE
- **Gap analysis**: Use `LAG()`/`LEAD()` window functions
- **Pivot tables**: Use conditional aggregation (`SUM(CASE WHEN ... THEN 1 END)`)
- **Recursive queries**: Use `WITH RECURSIVE` for hierarchical data

## Anti-Patterns to Avoid

- `SELECT *` in production queries
- Correlated subqueries where a JOIN would work
- Using `DISTINCT` to mask a bad join (fix the join instead)
- String concatenation for building dynamic SQL (parameterize instead)
- Implicit type conversions in WHERE clauses
- OR conditions on different columns (kills index usage -- restructure as UNION)
