import Link from "next/link";
import { catalogStatLabels } from "@/data/catalog-stats";
import { AnimatedOrgChart } from "@/components/home/animated-org-chart";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";

const stats: { value: string; label: string }[] = [
	{ value: catalogStatLabels.productCount, label: "Products" },
	{ value: catalogStatLabels.categoryCount, label: "Categories" },
	{ value: catalogStatLabels.industryCount, label: "Industries" },
	{ value: catalogStatLabels.averageSetupTime, label: "Avg Setup" },
];

export function Hero() {
	return (
		<section className="flex min-h-[100dvh] items-center py-24 md:py-32">
			<Container>
				<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
					{/* Left side */}
					<div>
						<Badge variant="secondary">
							{catalogStatLabels.productCount} Products /{" "}
							{catalogStatLabels.industryCount} Industries / Ready to Deploy
						</Badge>

						<h1 className="mt-6 text-4xl font-bold leading-none tracking-tighter md:text-5xl lg:text-6xl">
							The AI Agent Marketplace They Haven&apos;t Built Yet
						</h1>

						<p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-muted-foreground">
							Curated company templates, agent skills, and workflow recipes for
							the AI agent era. Install in minutes, not hours.
						</p>

						<div className="mt-8 flex gap-4">
							<Link
								href="/browse"
								className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-500 dark:bg-emerald-400 dark:hover:bg-emerald-300 active:scale-[0.98]"
							>
								Browse Marketplace
							</Link>
							<Link
								href="/category/company-templates"
								className="inline-flex items-center justify-center rounded-lg border border-zinc-200 px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-zinc-100 dark:border-white/10 dark:hover:bg-white/5 active:scale-[0.98]"
							>
								View Templates
							</Link>
						</div>

						<div className="mt-10 flex gap-8">
							{stats.map((stat) => (
								<div key={stat.label}>
									<div className="text-2xl font-bold text-foreground">
										{stat.value}
									</div>
									<div className="text-xs uppercase tracking-wider text-muted-foreground">
										{stat.label}
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Right side — animated org chart */}
					<div className="hidden lg:block">
						<AnimatedOrgChart />
					</div>
				</div>
			</Container>
		</section>
	);
}
