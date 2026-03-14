import { Layers, type LucideIcon, ShieldCheck, Timer } from "lucide-react";
import { Container } from "@/components/layout/container";

interface ValueProp {
	title: string;
	description: string;
	icon: LucideIcon;
}

const props: ValueProp[] = [
	{
		title: "Start from a business function",
		description:
			"Buy the closest match to the team you want to run: sales, recruiting, ecommerce, finance, customer success, and more.",
		icon: ShieldCheck,
	},
	{
		title: "Buy the package, not the blank slate",
		description:
			"Each product gives you a concrete operating shape to start from, so you are not inventing the org chart, workflow, and prompt stack from zero.",
		icon: Timer,
	},
	{
		title: "Upgrade as the company gets sharper",
		description:
			"Start with a full company template or a single skill, then layer on configs, MCP bundles, and workflows as the buying case gets clearer.",
		icon: Layers,
	},
];

export function ValueProps() {
	return (
		<section className="py-16 md:py-24">
			<Container>
				<h2 className="mb-12 text-3xl font-bold tracking-tighter md:text-4xl">
					Why buyers convert faster here
				</h2>
				<div className="space-y-12">
					{props.map((prop, index) => {
						const Icon = prop.icon;
						const isEven = index % 2 === 1;

						return (
							<div
								key={prop.title}
								className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto]"
							>
								<div className={isEven ? "md:order-2" : ""}>
									<h3 className="text-2xl font-bold tracking-tight">
										{prop.title}
									</h3>
									<p className="mt-3 max-w-[50ch] leading-relaxed text-muted-foreground">
										{prop.description}
									</p>
								</div>

								<div className={isEven ? "md:order-1" : ""}>
									<div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-card">
										<Icon
											className="size-8 text-emerald-600 dark:text-emerald-400"
											strokeWidth={1.5}
										/>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</Container>
		</section>
	);
}
