# ClipMarts - AI Agent Marketplace

## Project Overview
Third-party marketplace for AI agent company templates, skills, configs, MCP bundles, and workflow recipes. Built to capture SEO before Paperclip's official ClipMart ships.

## Tech Stack
- **Framework**: Next.js 15+ (App Router) with TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui (dark theme)
- **Package Manager**: bun (NEVER npm/yarn/pnpm)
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
│   ├── api/webhook/        # Stripe webhook handler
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
│   ├── products.ts         # Data access functions
│   ├── stripe.ts           # Stripe client init
│   ├── search.ts           # Client-side search/filter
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
- All product data lives in `src/data/products.ts` — no database
- Pages are SSG (static) for SEO; only API routes are dynamic
- Client-side filtering for browse (18-30 products, no server search needed)
- Stripe Checkout is redirect-based (not embedded) to minimize PCI scope
- Products mapped by `stripePriceId` in catalog data
- Free products use direct download links, no Stripe redirect
- Always include disclaimer: "Not affiliated with Paperclip, OpenClaw, or Anthropic"

## Environment Variables
```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_BASE_URL=https://clipmarts.com
```

## SEO Targets
Primary: clipmart, paperclip marketplace, AI agent marketplace, CLAUDE.md templates
Long-tail: paperclip company template, one-person AI company, MCP server bundle
