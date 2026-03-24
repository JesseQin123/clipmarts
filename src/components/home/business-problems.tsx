"use client";

import {
	ArrowRight,
	BarChart3,
	Code2,
	DollarSign,
	ShoppingCart,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { useInView } from "@/hooks/use-in-view";

interface ProblemCard {
	industry: string;
	icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
	problem: string;
	productName: string;
	productSlug: string;
	outcomes: string[];
}

const problems: ProblemCard[] = [
	{
		industry: "Sales",
		icon: BarChart3,
		problem: "Pipeline leaks from missed follow-ups and inconsistent qualification.",
		productName: "Sales Pipeline HQ",
		productSlug: "sales-pipeline-hq",
		outcomes: [
			"Cleaner pipeline coverage",
			"Faster follow-up",
			"Better lead qualification",
		],
	},
	{
		industry: "Engineering",
		icon: Code2,
		problem: "40% of dev time lost to review cycles, deploy overhead, and context switching.",
		productName: "Dev Shop",
		productSlug: "dev-shop",
		outcomes: [
			"Ship backlog faster",
			"Standardize code review",
			"Reduce delivery bottlenecks",
		],
	},
	{
		industry: "Finance",
		icon: DollarSign,
		problem: "Monthly close takes 2 weeks because reconciliation is still manual.",
		productName: "Finance Back Office",
		productSlug: "finance-back-office",
		outcomes: [
			"Faster monthly close",
			"Cleaner reconciliation",
			"Better cash visibility",
		],
	},
	{
		industry: "Ecommerce",
		icon: ShoppingCart,
		problem: "Late customer replies, stockouts, and refund chaos cost real revenue.",
		productName: "Ecommerce Ops",
		productSlug: "ecommerce-ops",
		outcomes: [
			"Speed up fulfillment",
			"Control inventory risk",
			"Improve support responsiveness",
		],
	},
];

function ProblemSolutionCard({
	card,
	index,
	visible,
}: {
	card: ProblemCard;
	index: number;
	visible: boolean;
}) {
	const Icon = card.icon;

	return (
		<div
			className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-all hover:border-emerald-300 dark:hover:border-emerald-400/30"
			style={{
				opacity: visible ? 1 : 0,
				transform: visible ? "translateY(0)" : "translateY(24px)",
				transition: `opacity 0.5s ease-out ${index * 100}ms, transform 0.5s ease-out ${index * 100}ms`,
			}}
		>
			{/* Header */}
			<div className="flex items-center gap-3">
				<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-zinc-100 dark:bg-zinc-800">
					<Icon
						className="size-5 text-zinc-500 dark:text-zinc-400"
						strokeWidth={1.5}
					/>
				</div>
				<span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
					{card.industry}
				</span>
			</div>

			{/* Problem */}
			<p className="mt-4 text-sm leading-relaxed text-muted-foreground">
				{card.problem}
			</p>

			{/* Divider */}
			<div className="my-4 h-px bg-border" />

			{/* Solution */}
			<div className="flex-1">
				<Link
					href={`/product/${card.productSlug}`}
					className="text-base font-semibold tracking-tight text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
				>
					{card.productName}
					<ArrowRight className="ml-1 inline size-4 transition-transform group-hover:translate-x-0.5" />
				</Link>
				<ul className="mt-3 space-y-1.5">
					{card.outcomes.map((outcome) => (
						<li
							key={outcome}
							className="flex items-start gap-2 text-sm text-muted-foreground"
						>
							<span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
							{outcome}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

export function BusinessProblems() {
	const [ref, isInView] = useInView(0.1);

	return (
		<section ref={ref} className="py-16 md:py-24">
			<Container>
				<div className="mb-8">
					<h2
						className="text-3xl font-bold tracking-tighter md:text-4xl"
						style={{
							opacity: isInView ? 1 : 0,
							transform: isInView ? "translateY(0)" : "translateY(16px)",
							transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
						}}
					>
						Business problems we solve
					</h2>
					<p
						className="mt-2 text-muted-foreground"
						style={{
							opacity: isInView ? 1 : 0,
							transition: "opacity 0.5s ease-out 0.15s",
						}}
					>
						Every product maps to a real operational pain point — not a generic AI demo.
					</p>
				</div>

				{/* Mobile: horizontal scroll, Desktop: 2x2 grid */}
				<div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-x-visible md:pb-0">
					{problems.map((card, i) => (
						<div key={card.productSlug} className="min-w-[280px] flex-shrink-0 md:min-w-0">
							<ProblemSolutionCard card={card} index={i} visible={isInView} />
						</div>
					))}
				</div>
			</Container>
		</section>
	);
}
