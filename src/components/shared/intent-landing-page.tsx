"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/browse/product-card";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { AnimatedFAQ } from "@/components/shared/animated-faq";
import { Badge } from "@/components/ui/badge";
import type { IntentPage } from "@/data/intent-pages";
import { getProductsBySlugs } from "@/lib/products";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema";
import { useInView } from "@/hooks/use-in-view";

interface IntentLandingPageProps {
	page: IntentPage;
}

export function IntentLandingPage({ page }: IntentLandingPageProps) {
	const products = getProductsBySlugs(page.recommendedSlugs);
	const breadcrumbItems = [
		{ name: "Home", url: "https://clipmarts.com" },
		{ name: page.shortTitle },
	];

	const [outcomesRef, outcomesInView] = useInView(0.1);
	const [productsRef, productsInView] = useInView(0.1);
	const [tipsRef, tipsInView] = useInView(0.1);

	return (
		<Container className="py-12 md:py-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateFAQSchema(page.faq)),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)),
				}}
			/>

			<Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.shortTitle }]} />

			<section className="mt-4 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-transparent to-blue-50 p-8 dark:border-emerald-400/20 dark:from-emerald-400/10 dark:via-transparent dark:to-blue-400/10 md:p-12">
				<Badge variant="secondary">{page.eyebrow}</Badge>
				<h1 className="mt-5 max-w-[18ch] text-4xl font-bold tracking-tighter md:text-6xl">
					{page.title}
				</h1>
				<p className="mt-5 max-w-[72ch] text-base leading-7 text-muted-foreground md:text-lg">
					{page.intro}
				</p>

				<div className="mt-6 flex flex-wrap gap-2">
					{page.idealFor.map((label) => (
						<Badge key={label} variant="outline" className="border-white/20">
							{label}
						</Badge>
					))}
				</div>

				<div className="mt-8 flex flex-wrap gap-3">
					<Link
						href={page.primaryCta.href}
						className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-500 dark:bg-emerald-400 dark:hover:bg-emerald-300"
					>
						{page.primaryCta.label}
					</Link>
					<Link
						href={page.secondaryCta.href}
						className="inline-flex items-center justify-center rounded-lg border border-zinc-200 px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-zinc-100 dark:border-white/10 dark:hover:bg-white/5"
					>
						{page.secondaryCta.label}
					</Link>
				</div>
			</section>

			<section ref={outcomesRef} className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
				{page.outcomes.map((outcome, i) => (
					<div
						key={outcome}
						className="rounded-2xl border border-border bg-card p-6"
						style={{
							opacity: outcomesInView ? 1 : 0,
							transform: outcomesInView ? "translateY(0)" : "translateY(20px)",
							transition: `opacity 0.5s ease-out ${i * 100}ms, transform 0.5s ease-out ${i * 100}ms`,
						}}
					>
						<p className="text-base font-medium tracking-tight">{outcome}</p>
					</div>
				))}
			</section>

			<section className="mt-16">
				<div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
					<div>
						<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
							Recommended products
						</h2>
						<p className="mt-2 max-w-[60ch] text-muted-foreground">
							These are the products on ClipMarts that map most directly to this
							buyer intent.
						</p>
					</div>
					<Link
						href={page.primaryCta.href}
						className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
					>
						View more
						<ChevronRight className="size-4" />
					</Link>
				</div>

				<div ref={productsRef} className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
					{products.map((product, i) => (
						<div
							key={product.slug}
							style={{
								opacity: productsInView ? 1 : 0,
								transform: productsInView ? "translateY(0)" : "translateY(20px)",
								transition: `opacity 0.5s ease-out ${i * 100}ms, transform 0.5s ease-out ${i * 100}ms`,
							}}
						>
							<ProductCard product={product} />
						</div>
					))}
				</div>
			</section>

			<section ref={tipsRef} className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr]">
				<div>
					<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
						What to buy first
					</h2>
					<div className="mt-6 space-y-4">
						{page.buyingTips.map((tip, i) => (
							<div
								key={tip}
								className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"
								style={{
									opacity: tipsInView ? 1 : 0,
									transform: tipsInView ? "translateY(0)" : "translateY(16px)",
									transition: `opacity 0.5s ease-out ${i * 100}ms, transform 0.5s ease-out ${i * 100}ms`,
								}}
							>
								<span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white dark:bg-emerald-500">
									{i + 1}
								</span>
								<span>{tip}</span>
							</div>
						))}
					</div>
				</div>

				<div>
					<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
						Questions buyers ask
					</h2>
					<div className="mt-6">
						<AnimatedFAQ items={page.faq} />
					</div>
				</div>
			</section>

			<section className="mt-16 rounded-3xl border border-border bg-card p-8 md:p-10">
				<h2 className="text-2xl font-bold tracking-tight md:text-3xl">
					Need the fastest path?
				</h2>
				<p className="mt-3 max-w-[60ch] text-muted-foreground">
					If you already know the function you want to automate, start with the
					products above. If not, browse the marketplace by category or industry
					and buy the package that matches a team budget you already understand.
				</p>
				<div className="mt-6 flex flex-wrap gap-3">
					<Link
						href={page.primaryCta.href}
						className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-500 dark:bg-emerald-400 dark:hover:bg-emerald-300"
					>
						{page.primaryCta.label}
					</Link>
					<Link
						href="/browse"
						className="inline-flex items-center justify-center rounded-lg border border-zinc-200 px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-zinc-100 dark:border-white/10 dark:hover:bg-white/5"
					>
						Browse all products
					</Link>
				</div>
			</section>
		</Container>
	);
}
