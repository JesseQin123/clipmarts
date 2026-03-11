# ClipMarts

The AI Agent Marketplace They Haven't Built Yet.

Curated company templates, agent skills, CLAUDE.md configs, MCP bundles, and workflow recipes for the AI agent era.

## Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Payments**: Stripe Checkout
- **Package Manager**: bun

## Getting Started

```bash
# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Stripe keys

# Run development server
bun run dev

# Build for production
bun run build
```

## Project Structure

```
src/
  app/              # Next.js App Router pages and API routes
    api/            # Stripe checkout and webhook endpoints
    about/          # About page
    browse/         # Product browsing page
    category/       # Category listing pages
    product/        # Individual product pages
  components/
    browse/         # Browse/filter UI components
    home/           # Homepage sections (hero, featured, categories)
    layout/         # Header, footer, container
    product/        # Product cards, detail views
    shared/         # Reusable components
    ui/             # shadcn/ui primitives
  content/
    products/       # Product content (markdown/data)
  data/             # Static data (categories, products, featured)
  lib/              # Utilities (Stripe, search, SEO, products)
  types/            # TypeScript type definitions
products/           # Product source files by category
```

## Product Categories

- **Company Templates** — Multi-agent company configs for Paperclip ($29-$99)
- **Agent Skills** — SKILL.md packages for specific workflows (Free-$19)
- **CLAUDE.md Configs** — Production-ready Claude Code configurations (Free-$9)
- **MCP Bundles** — Pre-configured MCP server setups ($19-$39)
- **Workflow Recipes** — End-to-end automation recipes ($29-$49)

## Environment Variables

See `.env.example` for required variables.

## Deployment

Optimized for Vercel. Push to main and deploy.

## License

MIT
