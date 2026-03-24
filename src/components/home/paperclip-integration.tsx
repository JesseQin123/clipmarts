"use client";

import { Building2, CheckCircle2, Code2, Settings, Terminal } from "lucide-react";
import { Container } from "@/components/layout/container";
import { useInView } from "@/hooks/use-in-view";

const badges = [
	{
		icon: CheckCircle2,
		label: "Paperclip Compatible",
		description: "One-command import into any Paperclip workspace",
	},
	{
		icon: Terminal,
		label: "Claude Code Compatible",
		description: "Works as skills, configs, and workflows in Claude Code",
	},
	{
		icon: Settings,
		label: "One-command deploy",
		description: "No manual wiring — agents and workflows activate instantly",
	},
];

function DashboardMock({ visible }: { visible: boolean }) {
	const nodes = [
		{ label: "CEO", x: 120, y: 20, active: false, delay: 0 },
		{ label: "Sales", x: 40, y: 80, active: true, delay: 200 },
		{ label: "Eng", x: 120, y: 80, active: true, delay: 300 },
		{ label: "Ops", x: 200, y: 80, active: false, delay: 400 },
	];

	const lines = [
		{ x1: 135, y1: 45, x2: 55, y2: 75, delay: 100 },
		{ x1: 135, y1: 45, x2: 135, y2: 75, delay: 200 },
		{ x1: 135, y1: 45, x2: 215, y2: 75, delay: 300 },
	];

	return (
		<div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/30 p-5 backdrop-blur-sm">
			{/* Title bar */}
			<div className="mb-4 flex items-center gap-3">
				<div className="flex gap-1.5">
					<span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
					<span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
					<span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
				</div>
				<span className="font-mono text-[10px] text-muted-foreground">
					Paperclip Dashboard — Org Chart
				</span>
			</div>

			{/* Org chart SVG */}
			<svg viewBox="0 0 270 130" className="w-full">
				{/* Connection lines */}
				{lines.map((line, i) => (
					<line
						key={i}
						x1={line.x1}
						y1={line.y1}
						x2={line.x2}
						y2={line.y2}
						className="stroke-zinc-300 dark:stroke-zinc-700"
						strokeWidth={1}
						strokeDasharray={visible ? "0" : "200"}
						strokeDashoffset={visible ? "0" : "200"}
						style={{
							transition: `stroke-dashoffset 0.6s ease-out ${line.delay + 300}ms`,
						}}
					/>
				))}

				{/* Nodes */}
				{nodes.map((node) => (
					<g key={node.label}>
						<rect
							x={node.x}
							y={node.y}
							width={30}
							height={25}
							rx={4}
							className={
								node.active
									? "fill-emerald-100 stroke-emerald-400 dark:fill-emerald-400/10 dark:stroke-emerald-400/40"
									: "fill-white stroke-zinc-200 dark:fill-zinc-800 dark:stroke-zinc-700"
							}
							strokeWidth={1}
							style={{
								opacity: visible ? 1 : 0,
								transition: `opacity 0.4s ease-out ${node.delay + 200}ms`,
							}}
						/>
						<text
							x={node.x + 15}
							y={node.y + 16}
							textAnchor="middle"
							className="fill-zinc-700 dark:fill-zinc-300"
							fontSize={8}
							fontWeight={600}
							style={{
								opacity: visible ? 1 : 0,
								transition: `opacity 0.4s ease-out ${node.delay + 300}ms`,
							}}
						>
							{node.label}
						</text>
						{node.active && (
							<circle
								cx={node.x + 26}
								cy={node.y + 4}
								r={3}
								className="fill-emerald-500"
								style={{
									opacity: visible ? 1 : 0,
									transition: `opacity 0.4s ease-out ${node.delay + 500}ms`,
								}}
							/>
						)}
					</g>
				))}
			</svg>
		</div>
	);
}

export function PaperclipIntegration() {
	const [ref, isInView] = useInView(0.1);

	return (
		<section ref={ref} className="py-16 md:py-24">
			<Container>
				<div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
					{/* Left: Dashboard mock */}
					<div
						style={{
							opacity: isInView ? 1 : 0,
							transform: isInView ? "translateX(0)" : "translateX(-24px)",
							transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
						}}
					>
						<DashboardMock visible={isInView} />
					</div>

					{/* Right: Copy + badges */}
					<div
						style={{
							opacity: isInView ? 1 : 0,
							transform: isInView ? "translateX(0)" : "translateX(24px)",
							transition:
								"opacity 0.6s ease-out 0.2s, transform 0.6s ease-out 0.2s",
						}}
					>
						<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
							Every product is Paperclip-native
						</h2>
						<p className="mt-3 max-w-[50ch] leading-relaxed text-muted-foreground">
							ClipMarts packages are built for Paperclip from the ground up.
							Import a company template and get a fully wired org chart with
							agents, workflows, and skills — no assembly required.
						</p>

						<div className="mt-8 space-y-4">
							{badges.map((badge, i) => {
								const Icon = badge.icon;
								return (
									<div
										key={badge.label}
										className="flex items-start gap-3 rounded-lg border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/20 px-4 py-3"
										style={{
											opacity: isInView ? 1 : 0,
											transform: isInView
												? "translateY(0)"
												: "translateY(12px)",
											transition: `opacity 0.4s ease-out ${300 + i * 100}ms, transform 0.4s ease-out ${300 + i * 100}ms`,
										}}
									>
										<Icon
											className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400"
											strokeWidth={1.5}
										/>
										<div>
											<p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
												{badge.label}
											</p>
											<p className="text-xs text-emerald-700/70 dark:text-emerald-400/60">
												{badge.description}
											</p>
										</div>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
}
