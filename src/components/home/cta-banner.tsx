import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { catalogStatLabels } from "@/data/catalog-stats";
import { Container } from "@/components/layout/container";
import { NewsletterForm } from "@/components/shared/newsletter-form";

export function CtaBanner() {
	return (
		<section className="py-16 md:py-24">
			<Container>
				<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
					{/* Left: CTA */}
					<div className="flex flex-col justify-center rounded-2xl border border-emerald-200 dark:border-emerald-400/20 bg-emerald-50 dark:bg-emerald-400/5 p-10 md:p-12">
						<h2 className="text-2xl font-bold tracking-tighter md:text-3xl">
							Stop configuring.
							<br />
							Start shipping.
						</h2>
						<p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
							{catalogStatLabels.productCount} production-ready products across{" "}
							{catalogStatLabels.industryCount} industries. Find what you need,
							deploy in minutes.
						</p>
						<Link
							href="/browse"
							className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 active:scale-[0.98]"
						>
							Browse Marketplace
							<ArrowRight className="size-4" />
						</Link>
					</div>

					{/* Right: Newsletter */}
					<div className="flex flex-col justify-center rounded-2xl border border-border bg-card p-10 md:p-12">
						<h3 className="text-lg font-semibold tracking-tight">
							Stay in the loop
						</h3>
						<p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
							New templates, skills, and workflow recipes — delivered to your
							inbox when they drop. No spam.
						</p>
						<div className="mt-6">
							<NewsletterForm variant="stacked" />
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
}
