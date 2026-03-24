import Link from "next/link";
import { Container } from "@/components/layout/container";
import { NewsletterForm } from "@/components/shared/newsletter-form";

const productLinks = [
	{ label: "Company Templates", href: "/category/company-templates" },
	{ label: "Agent Skills", href: "/category/agent-skills" },
	{ label: "CLAUDE.md Configs", href: "/category/claude-configs" },
	{ label: "MCP Bundles", href: "/category/mcp-bundles" },
	{ label: "Workflow Recipes", href: "/category/workflow-recipes" },
];

const companyLinks = [
	{ label: "About", href: "/about" },
	{ label: "Marketplace", href: "/browse" },
	{ label: "Pricing", href: "/pricing" },
	{ label: "FAQ", href: "/about#faq" },
	{ label: "Contact", href: "/contact" },
];

const guideLinks = [
	{ label: "Getting Started", href: "/getting-started" },
	{ label: "Paperclip Skills", href: "/paperclip-skills" },
	{ label: "Company Templates", href: "/paperclip-company-templates" },
	{ label: "Sales Agents", href: "/paperclip-sales-agents" },
	{ label: "Recruiting Agents", href: "/paperclip-recruiting-agents" },
	{ label: "Ecommerce Ops", href: "/paperclip-ecommerce-ops" },
];

const legalLinks = [
	{ label: "Terms", href: "/terms" },
	{ label: "Privacy", href: "/privacy" },
	{ label: "Refunds", href: "/refunds" },
];

function Footer() {
	return (
		<footer className="border-t border-emerald-100 dark:border-emerald-400/20">
			<Container className="py-12 md:py-16">
				<div className="mb-10 flex flex-col gap-4 border-b border-border pb-10 sm:flex-row sm:items-center sm:justify-between">
					<h3 className="text-sm font-medium">Stay in the loop</h3>
					<NewsletterForm variant="inline" />
				</div>

				<div className="grid grid-cols-1 gap-8 md:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
					<div className="space-y-4">
						<Link
							href="/"
							className="font-mono text-lg font-bold tracking-tighter"
						>
							ClipMarts
							<span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
						</Link>
						<p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
							Curated AI agent marketplace. Company templates, skills, configs,
							and more.
						</p>
						<p className="text-xs text-muted-foreground">
							&copy; {new Date().getFullYear()} ClipMarts. All rights reserved.
						</p>
					</div>

					<FooterColumn title="Products" links={productLinks} />
					<FooterColumn title="Company" links={companyLinks} />
					<FooterColumn title="Guides" links={guideLinks} />
					<FooterColumn title="Legal" links={legalLinks} />
				</div>

				<div className="mt-12 border-t border-border pt-8">
					<p className="text-xs text-muted-foreground">
						Not affiliated with Paperclip, OpenClaw, or Anthropic. Product names
						are trademarks of their respective owners.
					</p>
				</div>
			</Container>
		</footer>
	);
}

function FooterColumn({
	title,
	links,
}: {
	title: string;
	links: { label: string; href: string }[];
}) {
	return (
		<div className="space-y-3">
			<h3 className="text-sm font-medium tracking-tighter">{title}</h3>
			<ul className="space-y-2">
				{links.map((link) => (
					<li key={link.label}>
						<Link
							href={link.href}
							className="text-sm text-muted-foreground transition-colors hover:text-foreground"
						>
							{link.label}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}

export { Footer };
