# ClipMarts - AI Agent Marketplace

## Project Overview
Third-party marketplace for AI agent company templates, skills, configs, MCP bundles, and workflow recipes. Built to capture SEO before Paperclip's official ClipMart ships.

## Tech Stack
- **Framework**: Next.js 15+ (App Router) with TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui (dark theme)
- **Package Manager**: bun (NEVER npm/yarn/pnpm)
- **Auth & DB**: Supabase (auth, purchases, product metadata)
- **Payments**: Stripe Checkout (redirect-based)
- **Deployment**: Vercel
- **Domain**: clipmarts.com

## Commands
- `bun run dev` — Start dev server (Turbopack)
- `bun run build` — Production build (SSG)
- `bun run start` — Start production server
- `bun run lint` — ESLint check

## Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── api/checkout/       # Stripe Checkout session
│   ├── api/webhook/        # Stripe webhook (records purchases in Supabase)
│   ├── api/download/free/  # Free product download (records in Supabase)
│   ├── auth/               # Sign-in, sign-up, callback
│   ├── browse/             # Marketplace browse page
│   ├── product/[slug]/     # Product detail (SSG)
│   ├── category/[slug]/    # Category listing (SSG)
│   └── about/              # About/FAQ page
├── components/
│   ├── ui/                 # shadcn/ui primitives
│   ├── layout/             # Header, Footer, MobileNav
│   ├── home/               # Landing page sections
│   ├── browse/             # Browse page components
│   ├── product/            # Product detail components
│   └── shared/             # Reusable components
├── data/                   # Product catalog (TypeScript, no DB)
│   ├── products.ts         # Single source of truth
│   ├── categories.ts       # Category definitions
│   └── featured.ts         # Featured product lists
├── lib/                    # Utilities and clients
│   ├── supabase/           # Supabase clients (client.ts, server.ts, middleware.ts)
│   ├── products.ts         # Data access functions
│   ├── stripe.ts           # Stripe client init
│   ├── search.ts           # Client-side search/filter (incl. industry filter)
│   ├── seo.ts              # Metadata generators
│   └── utils.ts            # cn(), formatPrice(), etc.
├── types/
│   └── product.ts          # Core type definitions
└── styles/
    └── globals.css         # Tailwind v4 + dark theme
products/                   # Downloadable product packages
public/images/              # Brand assets, OG images
```

## Design System
- **Theme**: Premium dark — black/zinc-950 base
- **Accent**: Neon green (#00ff88) primary, electric blue (#00d4ff) secondary
- **Effects**: Glow on hover, gradient backgrounds, backdrop blur
- **Typography**: Geist Mono for code, Inter/system for body
- **Tone**: Edgy, premium — "The marketplace they haven't built yet"

## Key Conventions
- Product catalog lives in `src/data/products.ts` (54 products, SSG source of truth)
- Purchase records stored in Supabase `purchases` table
- Supabase Auth for user sign-in/sign-up (email + password)
- Stripe webhook records purchases in Supabase with user association
- Pages are SSG (static) for SEO; only API routes and auth are dynamic
- Client-side filtering for browse (54 products, includes industry filter)
- Stripe Checkout is redirect-based (not embedded) to minimize PCI scope
- Stripe Price IDs configured via env vars (STRIPE_PRICE_STARTER, STRIPE_PRICE_PRO, STRIPE_PRICE_ENTERPRISE)
- Free products use direct download links, no Stripe redirect
- Always include disclaimer: "Not affiliated with Paperclip, OpenClaw, or Anthropic"

## Supabase Setup
1. Create project at supabase.com
2. Run `supabase/schema.sql` in SQL Editor (creates profiles, purchases, products tables)
3. Enable Email auth in Authentication > Providers
4. Copy project URL and keys to `.env.local`

## Environment Variables
```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
SUPABASE_SECRET_KEY=sb_secret_your_key
NEXT_PUBLIC_BASE_URL=https://clipmarts.com
```

## SEO Targets
Primary: clipmart, paperclip marketplace, AI agent marketplace, CLAUDE.md templates
Long-tail: paperclip company template, one-person AI company, MCP server bundle
