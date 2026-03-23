---
name: Solopreneur Starter
description: Claude Code configuration: Solopreneur Starter
slug: solopreneur-starter
---

# CLAUDE.md -- Solopreneur Starter

## Project Context
Solo developer shipping fast. Optimize for speed and iteration, not ceremony.

## Commands
- `bun run dev` -- development server (Turbopack)
- `bun run build` -- production build (must pass before deploy)
- `bun run lint` -- lint check
- `bun run test` -- run tests (Vitest)

## Code Style
- TypeScript strict mode. No `any` unless truly unavoidable (add a comment explaining why).
- Prefer async/await over .then() chains
- Functions under 30 lines. If longer, extract a helper.
- Files under 200 lines. If longer, split into modules.
- Use optional chaining and nullish coalescing: `obj?.nested ?? default`
- TODOs are fine -- format as `TODO(reason):` so they are greppable

## File Organization
```
src/
  app/          # Next.js App Router pages
  components/   # React components (one component per file)
  lib/          # Utility functions and clients
  types/        # TypeScript type definitions
  data/         # Static data (no database)
```

## Git Workflow
- Commit directly to main (no branches for solo work)
- Commit often, messages in imperative mood: "Add feature" not "Added feature"
- Run `bun run build` before every push
- Never commit .env files, node_modules, or .next/

## Testing
- Write tests for business logic and data transformations
- UI components: test behavior, not implementation details
- Skip tests for pure configuration and styling
- Coverage goal: 70% for critical paths, no hard enforcement

## Dependencies
- Check if a built-in API or existing dependency solves the problem before adding a new package
- Prefer small, focused packages over large frameworks
- Always pin exact versions in package.json

## Deployment
- Vercel auto-deploys from main
- Preview deployments on every push
- Check preview URL before merging to production

## When Stuck
- Search the codebase first: `grep -r "term" src/`
- Check existing utilities in `src/lib/` before writing new ones
- If a function feels complex, write the test first to clarify the interface
