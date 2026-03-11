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
		<section className="py-24 md:py-32">
			<Container>
				<div className="space-y-16">
					{props.map((prop, index) => {
						const Icon = prop.icon;
						const isEven = index % 2 === 1;

						return (
							<div
								key={prop.title}
								className="grid grid-cols-1 items-center gap-8 md:grid-cols-2"
							>
								{/* Text side */}
								<div className={isEven ? "md:order-2" : ""}>
									<h3 className="text-2xl font-bold tracking-tight">
										{prop.title}
									</h3>
									<p className="mt-3 max-w-[45ch] leading-relaxed text-muted-foreground">
										{prop.description}
									</p>
								</div>

								{/* Icon / visual side */}
								<div className={isEven ? "md:order-1" : ""}>
									<div className="flex aspect-square max-w-[280px] items-center justify-center rounded-2xl border border-white/5 bg-card">
										<Icon className="size-12 text-emerald-400" />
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
