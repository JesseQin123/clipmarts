---
name: Enterprise Development Config
description: Claude Code configuration: Enterprise Development Config
slug: enterprise-dev
---

# CLAUDE.md -- Enterprise Development Config

## Team Context
Multi-developer team with compliance requirements. All changes require review, testing, and documentation.

## Commands
- `bun run dev` -- development server
- `bun run build` -- production build
- `bun run test` -- run full test suite (Vitest)
- `bun run test:unit` -- unit tests only
- `bun run test:integration` -- integration tests only
- `bun run lint` -- ESLint + Prettier check
- `bun run lint:fix` -- auto-fix lint issues
- `bun run typecheck` -- TypeScript type checking
- `bun run security-scan` -- dependency vulnerability scan

## Branch Strategy
- `main` is protected -- no direct commits, ever
- Feature branches: `feat/<TICKET-ID>-<short-description>`
- Bug fix branches: `fix/<TICKET-ID>-<short-description>`
- Hotfix branches: `hotfix/<TICKET-ID>-<short-description>`
- Delete branches after merge

## Pull Request Requirements
All PRs must satisfy before merge:
- [ ] CI pipeline passes (lint, typecheck, test, security-scan)
- [ ] At least 1 approval from a code owner
- [ ] Tests cover new code paths (no decrease in coverage)
- [ ] No TODO without a linked ticket ID
- [ ] CHANGELOG.md updated for user-facing changes
- [ ] API changes include migration guide in PR description
- [ ] No new `any` types without justification comment
- [ ] No disabled lint rules without team approval

## Commit Messages
Follow Conventional Commits:
```
feat(scope): add user email validation
fix(scope): handle null response from payment API
docs(scope): update API endpoint documentation
refactor(scope): extract auth middleware
test(scope): add edge cases for cart calculation
```

## Security Rules -- MANDATORY
- NEVER commit secrets, tokens, API keys, or credentials
- NEVER disable ESLint security rules
- NEVER use `eval()`, `Function()`, or `innerHTML` with user input
- NEVER log sensitive data (PII, tokens, passwords)
- Flag ALL new dependency additions for review in the PR description
- All user input must be validated at the API boundary
- Use parameterized queries -- no string concatenation for SQL
- Run `bun run security-scan` before every PR

## Code Standards
- TypeScript strict mode, zero `any` (use `unknown` + type narrowing)
- All functions must have explicit return types
- All public functions must have JSDoc comments
- Max function length: 25 lines
- Max file length: 200 lines
- Max function parameters: 3 (use an options object for more)
- Prefer composition over inheritance
- Error handling: never swallow errors silently; always log or re-throw

## Testing Requirements
- Unit tests: all business logic, utilities, and data transformations
- Integration tests: all API endpoints and database operations
- Coverage threshold: 80% lines, 80% branches (CI enforced)
- Test naming: `should [expected behavior] when [condition]`
- No test should depend on another test's state

## Monorepo Conventions (if applicable)
- Each package owns its own `package.json`, tests, and README
- Shared types live in `packages/shared-types/`
- Cross-package imports use workspace protocol: `@company/package-name`
- Changes to shared packages require broader review

## Incident Response
If you encounter a production issue:
1. Do NOT push a fix directly to main
2. Create a `hotfix/` branch from the latest release tag
3. Write a reproducing test first
4. Fix with the minimum change needed
5. Get expedited review (tag on-call reviewer)
6. After merge, create an incident report from the template

## Documentation
- Every new API endpoint needs OpenAPI/Swagger documentation
- Architecture decisions are recorded as ADRs in `docs/adr/`
- README.md in each package must stay current
