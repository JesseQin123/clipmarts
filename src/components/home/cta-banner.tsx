import Link from "next/link";
import { Container } from "@/components/layout/container";
import { NewsletterForm } from "@/components/shared/newsletter-form";

export function CtaBanner() {
	return (
		<section className="py-16 md:py-24">
			<Container>
				<div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-12 md:p-16">
					<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
						Stop configuring. Start shipping.
					</h2>
					<p className="mt-4 text-muted-foreground">
						Browse our collection of production-ready templates, skills, and
						configs.
					</p>
					<Link
						href="/browse"
						className="mt-8 inline-block rounded-lg bg-emerald-400 px-8 py-3 font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 active:scale-[0.98]"
					>
						Browse Marketplace
					</Link>
					<NewsletterForm variant="stacked" />
				</div>
			</Container>
		</section>
	);
}
