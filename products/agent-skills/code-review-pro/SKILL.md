# Code Review Pro Skill

A code review skill focused on catching real bugs and security issues. Skip the style nitpicks -- that is what linters are for.

## Review Priority

Check in this order. Stop at the first blocking issue and flag it before continuing.

### P0 -- Blocking (must fix before merge)

- **Security vulnerabilities**
  - SQL injection, XSS, CSRF, auth bypass
  - Hardcoded secrets, tokens, or API keys
  - Unsafe deserialization, path traversal
  - Missing input validation on user-facing endpoints

- **Data integrity risks**
  - Missing database transactions for multi-step writes
  - Silent data loss (swallowed errors, ignored return values)
  - Race conditions on shared state

- **Logic errors**
  - Off-by-one errors in loops or array access
  - Null/undefined dereferences without guards
  - Wrong boolean logic (De Morgan's law violations)
  - Incorrect comparison operators (= vs == vs ===)

### P1 -- Important (should fix before merge)

- **Error handling**
  - Uncaught exceptions that crash the process
  - Missing fallback for network/API failures
  - Empty catch blocks that swallow errors silently
  - User-facing errors that expose internal details

- **Performance**
  - N+1 database queries
  - Unbounded loops or recursive calls
  - Missing pagination on list endpoints
  - Large objects held in memory unnecessarily

- **Edge cases**
  - Empty arrays/strings as input
  - Maximum/minimum integer values
  - Unicode characters in user input
  - Concurrent requests to the same resource

### P2 -- Suggestions (non-blocking, leave as comments)

- Unclear variable or function names
- Functions longer than 30 lines that could be split
- Missing test coverage for new branches
- Opportunities to use existing utility functions

## Review Format

For each finding, use this structure:

```
**[P0/P1/P2]** [Category]: [Brief description]

File: `path/to/file.ts` line [N]

[Explanation of the issue and why it matters]

Suggested fix:
[code or approach]
```

## What to Skip

- Formatting and style (defer to linters and formatters)
- Personal preference on naming that does not affect clarity
- "I would have done it differently" without a concrete improvement
- Nitpicks on code that is being deleted or replaced

## Review Checklist (copy for each PR)

```
### Security
- [ ] No secrets, tokens, or keys in code
- [ ] User input is validated and sanitized
- [ ] Auth checks present on protected routes
- [ ] No SQL/NoSQL injection vectors

### Logic
- [ ] Edge cases handled (null, empty, max values)
- [ ] Error paths return appropriate responses
- [ ] Database operations use transactions where needed

### Performance
- [ ] No N+1 queries
- [ ] Lists are paginated
- [ ] No unbounded operations

### Testing
- [ ] New code paths have test coverage
- [ ] Tests check behavior, not implementation
- [ ] Edge cases are tested
```
