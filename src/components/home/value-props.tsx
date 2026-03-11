import { Layers, type LucideIcon, ShieldCheck, Timer } from "lucide-react";
import { Container } from "@/components/layout/container";

interface ValueProp {
	title: string;
	description: string;
	icon: LucideIcon;
}

const props: ValueProp[] = [
	{
		title: "Curated & Tested",
		description:
			"Every product is reviewed for quality, security, and compatibility. No scraped registries. No malware surprises.",
		icon: ShieldCheck,
	},
	{
		title: "Ready in Minutes",
		description:
			"Drop configs into your project and go. No hours of setup. No configuration rabbit holes.",
		icon: Timer,
	},
	{
		title: "Complete Stacks",
		description:
			"Full company templates, not loose files. Agents, skills, workflows, and configs — wired together.",
		icon: Layers,
	},
];

export function ValueProps() {
	return (
		<section className="py-16 md:py-24">
			<Container>
				<h2 className="mb-12 text-3xl font-bold tracking-tighter md:text-4xl">
					Why ClipMarts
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
