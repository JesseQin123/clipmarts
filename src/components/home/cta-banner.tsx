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
							Know the department,
							<br />
							not the exact file?
						</h2>
						<p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
							Start with company templates if you want the full operating system.
							Start with skills if you want one role to get better fast. The
							marketplace now covers {catalogStatLabels.industryCount} industries
							and {catalogStatLabels.productCount} packaged products.
						</p>
						<Link
							href="/paperclip-company-templates"
							className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 active:scale-[0.98]"
						>
							Start with Company Templates
							<ArrowRight className="size-4" />
						</Link>
					</div>

					{/* Right: Newsletter */}
					<div className="flex flex-col justify-center rounded-2xl border border-border bg-card p-10 md:p-12">
						<h3 className="text-lg font-semibold tracking-tight">
							Get new sellable packages first
						</h3>
						<p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
							New company templates, skills, and vertical packages go out here
							first. Useful if you are reselling AI teams or packaging services
							on top of Paperclip.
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
