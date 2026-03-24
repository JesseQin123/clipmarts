"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useInView } from "@/hooks/use-in-view";

interface Tier {
	name: string;
	price: string;
	description: string;
	highlight: boolean;
	features: string[];
	cta: string;
	href: string;
	count: number;
}

export function PricingTiers({ tiers }: { tiers: Tier[] }) {
	const [ref, isInView] = useInView(0.1);

	return (
		<div
			ref={ref}
			className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
		>
			{tiers.map((tier, i) => (
				<div
					key={tier.name}
					className={`relative flex flex-col rounded-xl border p-6 ${
						tier.highlight
							? "border-emerald-500/50 shadow-[0_0_24px_rgba(52,211,153,0.08)]"
							: "border-border"
					}`}
					style={{
						opacity: isInView ? 1 : 0,
						transform: isInView ? "translateY(0)" : "translateY(24px)",
						transition: `opacity 0.6s ease-out ${i * 100}ms, transform 0.6s ease-out ${i * 100}ms`,
					}}
				>
					{tier.highlight && (
						<span className="animate-pulse-glow absolute -top-3 left-6 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-semibold text-white dark:bg-emerald-500">
							Popular
						</span>
					)}

					<div>
						<h3 className="text-lg font-semibold">{tier.name}</h3>
						<div className="mt-2 flex items-baseline gap-1">
							<span className="text-3xl font-bold tracking-tight">
								{tier.price}
							</span>
							<span className="text-sm text-muted-foreground">
								/ one-time
							</span>
						</div>
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							{tier.description}
						</p>
						<p className="mt-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
							{tier.count} products available
						</p>
					</div>

					<ul className="mt-6 flex-1 space-y-3">
						{tier.features.map((feature, j) => (
							<li
								key={feature}
								className="flex items-start gap-2.5"
								style={{
									opacity: isInView ? 1 : 0,
									transform: isInView ? "translateX(0)" : "translateX(-8px)",
									transition: `opacity 0.4s ease-out ${i * 100 + 200 + j * 50}ms, transform 0.4s ease-out ${i * 100 + 200 + j * 50}ms`,
								}}
							>
								<Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
								<span className="text-sm text-muted-foreground">
									{feature}
								</span>
							</li>
						))}
					</ul>

					<Link
						href={tier.href}
						className={`mt-8 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors active:scale-[0.98] ${
							tier.highlight
								? "bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400"
								: "border border-border bg-background text-foreground hover:bg-zinc-50 dark:hover:bg-white/5"
						}`}
					>
						{tier.cta}
					</Link>
				</div>
			))}
		</div>
	);
}
