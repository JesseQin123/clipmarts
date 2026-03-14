import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { intentPages } from "@/data/intent-pages";

export function IntentGuides() {
	return (
		<section className="py-16 md:py-20">
			<Container>
				<div className="mb-8 max-w-[72ch]">
					<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
						Start with what the buyer is actually trying to hire
					</h2>
					<p className="mt-3 text-base leading-7 text-muted-foreground">
						These pages are built for high-intent searches like Paperclip skills,
						Paperclip sales agents, and Paperclip company templates. They are also
						the fastest way for a buyer to understand what to buy first.
					</p>
				</div>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
					{intentPages.map((page) => (
						<Link
							key={page.slug}
							href={`/${page.slug}`}
							className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-emerald-300 dark:hover:border-emerald-400/30"
						>
							<p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
								{page.eyebrow}
							</p>
							<h3 className="mt-3 text-xl font-semibold tracking-tight">
								{page.shortTitle}
							</h3>
							<p className="mt-2 text-sm leading-6 text-muted-foreground">
								{page.description}
							</p>
							<div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground">
								Open guide
								<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
							</div>
						</Link>
					))}
				</div>
			</Container>
		</section>
	);
}
