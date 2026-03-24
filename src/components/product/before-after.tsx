"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import type { Product } from "@/types/product";

interface BeforeAfterProps {
	product: Product;
}

function derivePainPoints(product: Product): string[] {
	const painPoints: string[] = [];

	// Derive from whyBuy narrative
	if (product.whyBuy) {
		const text = product.whyBuy.toLowerCase();
		if (text.includes("manual") || text.includes("spreadsheet"))
			painPoints.push("Manual, error-prone processes eating up team hours");
		if (text.includes("expensive") || text.includes("cost"))
			painPoints.push("High cost of specialized labor for repetitive tasks");
		if (text.includes("miss") || text.includes("gap") || text.includes("leak"))
			painPoints.push("Missed steps and gaps in critical workflows");
		if (text.includes("slow") || text.includes("week") || text.includes("time"))
			painPoints.push("Slow turnaround on time-sensitive operations");
		if (text.includes("invent") || text.includes("scratch") || text.includes("zero"))
			painPoints.push("Starting from scratch without a proven operating model");
	}

	// Derive from idealFor context
	if (product.idealFor) {
		if (product.idealFor.some((f) => f.toLowerCase().includes("sales")))
			painPoints.push("Pipeline visibility gaps and inconsistent follow-up");
		if (product.idealFor.some((f) => f.toLowerCase().includes("finance")))
			painPoints.push("Reconciliation bottlenecks slowing monthly close");
		if (product.idealFor.some((f) => f.toLowerCase().includes("ecommerce")))
			painPoints.push("Customer response delays hurting retention");
	}

	// Ensure at least 3 points, deduplicate
	const unique = [...new Set(painPoints)].slice(0, 4);
	if (unique.length < 3) {
		const fallbacks = [
			"Fragmented tools and disconnected workflows",
			"No standardized operating structure for the function",
			"Senior staff stuck on low-leverage coordination work",
		];
		for (const fb of fallbacks) {
			if (unique.length >= 3) break;
			if (!unique.includes(fb)) unique.push(fb);
		}
	}

	return unique;
}

export function BeforeAfter({ product }: BeforeAfterProps) {
	const [ref, isInView] = useInView(0.1);

	// Only show for products with sales data
	if (!product.outcomes || product.outcomes.length === 0) return null;

	const painPoints = derivePainPoints(product);

	return (
		<div ref={ref} className="mt-10">
			<h2
				className="text-xl font-semibold tracking-tight"
				style={{
					opacity: isInView ? 1 : 0,
					transition: "opacity 0.4s ease-out",
				}}
			>
				Before vs. After
			</h2>
			<div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
				{/* Before column */}
				<div
					className="rounded-xl border border-red-200/60 dark:border-red-400/20 bg-red-50/50 dark:bg-red-950/10 p-5"
					style={{
						opacity: isInView ? 1 : 0,
						transform: isInView ? "translateX(0)" : "translateX(-16px)",
						transition: "opacity 0.5s ease-out 0.1s, transform 0.5s ease-out 0.1s",
					}}
				>
					<p className="mb-3 text-sm font-semibold uppercase tracking-wider text-red-600/80 dark:text-red-400/80">
						Before
					</p>
					<ul className="space-y-2.5">
						{painPoints.map((point) => (
							<li
								key={point}
								className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
							>
								<XCircle className="mt-0.5 size-4 shrink-0 text-red-400/70 dark:text-red-400/50" strokeWidth={1.5} />
								{point}
							</li>
						))}
					</ul>
				</div>

				{/* After column */}
				<div
					className="rounded-xl border border-emerald-200/60 dark:border-emerald-400/20 bg-emerald-50/50 dark:bg-emerald-950/10 p-5"
					style={{
						opacity: isInView ? 1 : 0,
						transform: isInView ? "translateX(0)" : "translateX(16px)",
						transition: "opacity 0.5s ease-out 0.2s, transform 0.5s ease-out 0.2s",
					}}
				>
					<p className="mb-3 text-sm font-semibold uppercase tracking-wider text-emerald-600/80 dark:text-emerald-400/80">
						After deploying {product.name}
					</p>
					<ul className="space-y-2.5">
						{product.outcomes.map((outcome) => (
							<li
								key={outcome}
								className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
							>
								<CheckCircle2
									className="mt-0.5 size-4 shrink-0 text-emerald-500 dark:text-emerald-400"
									strokeWidth={1.5}
								/>
								<span className="first-letter:uppercase">{outcome}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
