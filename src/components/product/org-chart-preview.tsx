"use client";

import { useInView } from "@/hooks/use-in-view";
import type { Product } from "@/types/product";

function extractAgentNames(contents: string[]): string[] {
	return contents
		.filter((f) => f.startsWith("agents/") && f.endsWith(".md"))
		.map((f) => {
			const name = f.replace("agents/", "").replace(".md", "");
			return name
				.split("-")
				.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
				.join(" ");
		});
}

function StaticOrgChart({
	manager,
	reports,
}: {
	manager: string;
	reports: string[];
}) {
	return (
		<div className="mt-4 rounded-xl border border-zinc-100 dark:border-white/5 bg-card p-6">
			<div className="flex justify-center">
				<div className="rounded-lg border border-emerald-200 dark:border-emerald-400/30 bg-emerald-50/50 dark:bg-emerald-400/5 px-5 py-3 text-center">
					<p className="text-sm font-semibold">{manager}</p>
					<p className="text-xs text-muted-foreground">Lead</p>
				</div>
			</div>
			<div className="mx-auto h-6 w-px bg-zinc-300 dark:bg-white/10" />
			<div
				className="mx-auto h-px bg-zinc-300 dark:bg-white/10"
				style={{ width: "60%" }}
			/>
			<div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
				{reports.map((name) => (
					<div
						key={name}
						className="rounded-lg border border-zinc-100 dark:border-white/5 px-4 py-3 text-center"
					>
						<p className="text-sm font-medium">{name}</p>
					</div>
				))}
			</div>
		</div>
	);
}

function AnimatedOrgChart({
	manager,
	reports,
}: {
	manager: string;
	reports: string[];
}) {
	const [ref, isInView] = useInView(0.1);

	// Compute SVG line positions based on report count
	const totalReports = reports.length;
	const svgHeight = 240;
	const managerY = 50;
	const reportY = 170;

	return (
		<div
			ref={ref}
			className="mt-4 rounded-xl border border-zinc-100 dark:border-white/5 bg-card p-6"
		>
			{/* Manager — phased reveal */}
			<div className="flex justify-center">
				<div
					className="rounded-lg border border-emerald-200 dark:border-emerald-400/30 bg-emerald-50/50 dark:bg-emerald-400/5 px-5 py-3 text-center"
					style={{
						opacity: isInView ? 1 : 0,
						transform: isInView ? "translateY(0)" : "translateY(12px)",
						transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
					}}
				>
					<p className="text-sm font-semibold">{manager}</p>
					<p className="text-xs text-muted-foreground">Lead</p>
				</div>
			</div>

			{/* SVG connection lines with strokeDashoffset animation */}
			<svg
				className="pointer-events-none mx-auto my-2 block"
				width="100%"
				height="60"
				viewBox={`0 0 ${totalReports * 100} 60`}
				preserveAspectRatio="xMidYMid meet"
			>
				{reports.map((_, i) => {
					const centerX = (totalReports * 100) / 2;
					const reportX =
						i * (totalReports > 1 ? (totalReports * 100 - 100) / (totalReports - 1) : 0) + 50;
					const isKeyAgent = i === 0 || i === 1;

					return (
						<line
							key={i}
							x1={centerX}
							y1={0}
							x2={totalReports > 1 ? reportX : centerX}
							y2={60}
							className={
								isKeyAgent
									? "stroke-emerald-400/60 dark:stroke-emerald-400/40"
									: "stroke-zinc-300 dark:stroke-zinc-700"
							}
							strokeWidth={isKeyAgent ? 1.5 : 1}
							strokeDasharray="100"
							strokeDashoffset={isInView ? "0" : "100"}
							style={{
								transition: `stroke-dashoffset 0.6s ease-out ${300 + i * 80}ms`,
							}}
						/>
					);
				})}
			</svg>

			{/* Reports grid — staggered fan-out */}
			<div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
				{reports.map((name, i) => {
					const isKeyAgent = i === 0 || i === 1;
					return (
						<div
							key={name}
							className={`rounded-lg border px-4 py-3 text-center transition-shadow ${
								isKeyAgent
									? "border-emerald-200/60 dark:border-emerald-400/20 shadow-[0_0_8px_rgba(52,211,153,0.08)]"
									: "border-zinc-100 dark:border-white/5"
							}`}
							style={{
								opacity: isInView ? 1 : 0,
								transform: isInView
									? "translateY(0) scale(1)"
									: "translateY(16px) scale(0.95)",
								transition: `opacity 0.4s ease-out ${400 + i * 80}ms, transform 0.4s ease-out ${400 + i * 80}ms`,
							}}
						>
							<p className="text-sm font-medium">{name}</p>
							{isKeyAgent && (
								<span
									className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"
									style={{
										animation: isInView
											? "pulse-glow 2s ease-in-out infinite"
											: "none",
										animationDelay: `${600 + i * 200}ms`,
									}}
								/>
							)}
						</div>
					);
				})}
			</div>
		</div>
	);
}

function OrgChartPreview({ product }: { product: Product }) {
	if (product.category !== "company-templates") return null;

	const agents = extractAgentNames(product.contents);
	if (agents.length === 0) return null;

	const manager = agents[0];
	const reports = agents.slice(1);

	return (
		<div className="mt-10">
			<h2 className="text-xl font-semibold tracking-tight">
				Organization Chart
			</h2>
			{reports.length < 3 ? (
				<StaticOrgChart manager={manager} reports={reports} />
			) : (
				<AnimatedOrgChart manager={manager} reports={reports} />
			)}
		</div>
	);
}

export { OrgChartPreview };
