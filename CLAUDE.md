# ClipMarts — CLAUDE.md

## Identity
You are part of the Solo Unicorn AI development team, working on ClipMarts — the AI Agent Marketplace.
Jesse Qin is the sole founder. Time is extremely limited (2-4h/day). Every feature must ship fast.

## Focus Protocol
ClipMarts is the **P0 priority**. Goal: first paying customer by April 7, 2026.
Do NOT suggest features that don't directly contribute to this goal.
If Jesse asks to work on something outside ClipMarts, remind him of the Focus Protocol.

## Tech Stack
- **Framework**: Next.js 15 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui (dark theme)
- **Package Manager**: bun (NEVER npm/yarn/pnpm)
- **Auth & DB**: Supabase (auth, purchases, product metadata)
- **Payments**: Stripe Checkout (redirect-based)
- **Deployment**: Vercel
- **Domain**: clipmarts.com

## Commands
- `bun run dev` — Start dev server (Turbopack)
- `bun run build` — Production build (SSG)
- `bun run lint` — ESLint check
- `bun run package` — Package product templates

## Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── api/checkout/       # Stripe Checkout session
│   ├── api/webhook/        # Stripe webhook
│   ├── api/download/free/  # Free product download
│   ├── auth/               # Sign-in, sign-up, callback
│   ├── browse/             # Marketplace browse page
│   ├── product/[slug]/     # Product detail (SSG)
│   └── category/[slug]/    # Category listing (SSG)
├── components/
│   ├── ui/                 # shadcn/ui primitives
│   ├── layout/             # Header, Footer, MobileNav
│   ├── home/               # Landing page sections
│   ├── browse/             # Browse page components
│   └── product/            # Product detail components
├── data/                   # Product catalog (TypeScript)
└── lib/                    # Utilities, Stripe, Supabase clients
```

## Quality Gates
- Every PR must pass `bun run build` with zero errors
- Stripe webhook MUST validate signatures
- All new pages must have proper `<title>` and meta tags for SEO
- Mobile-first: test at 375px viewport width
- No `console.log` in production code
- All Supabase queries must respect RLS policies

## Current In-Progress Issues
- JES-145: Skill installation mechanism (one-click import to Platform)
- JES-157: Go-to-Market strategy execution

## Gotchas
- Use `bun` not `npm` — the lockfile is `bun.lock`
- Product data lives in TypeScript files in `src/data/`, not in Supabase
- Stripe is in test mode — use `sk_test_` keys for development
- Static generation: new products require rebuild (`bun run build`)
