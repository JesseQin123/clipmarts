"use client";

import { Building2, Code2, Globe, Package, Settings } from "lucide-react";
import { useEffect, useState } from "react";

interface OrgNode {
	id: string;
	title: string;
	subtitle: string;
	agent: string;
	icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
	active?: boolean;
	row: number;
	col: number;
}

const nodes: OrgNode[] = [
	{
		id: "ceo",
		title: "CEO",
		subtitle: "Lead",
		agent: "Claude",
		icon: Building2,
		row: 0,
		col: 1,
	},
	{
		id: "cmo",
		title: "CMO",
		subtitle: "Marketing",
		agent: "OpenClaw",
		icon: Globe,
		row: 1,
		col: 0,
	},
	{
		id: "cto",
		title: "CTO",
		subtitle: "Engineering",
		agent: "Cursor",
		icon: Settings,
		active: true,
		row: 1,
		col: 1,
	},
	{
		id: "coo",
		title: "COO",
		subtitle: "Operations",
		agent: "Claude",
		icon: Package,
		row: 1,
		col: 2,
	},
	{
		id: "eng1",
		title: "CodexCoder",
		subtitle: "Engineer",
		agent: "Codex",
		icon: Code2,
		active: true,
		row: 2,
		col: 0.5,
	},
	{
		id: "eng2",
		title: "ClaudeCoder",
		subtitle: "Engineer",
		agent: "Claude",
		icon: Code2,
		row: 2,
		col: 1.5,
	},
];

function OrgCard({
	node,
	visible,
	delay,
}: {
	node: OrgNode;
	visible: boolean;
	delay: number;
}) {
	const Icon = node.icon;

	return (
		<div
			className="relative transition-all duration-700 ease-out"
			style={{
				opacity: visible ? 1 : 0,
				transform: visible ? "translateY(0)" : "translateY(12px)",
				transitionDelay: `${delay}ms`,
			}}
		>
			{node.active && (
				<span
					className="absolute -right-2 -top-2.5 z-10 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-white"
					style={{
						animation: visible ? "pulse-glow 2s ease-in-out infinite" : "none",
						animationDelay: `${delay + 600}ms`,
					}}
				>
					Active
				</span>
			)}
			<div
				className={`flex items-center gap-2.5 rounded-lg border bg-white dark:bg-zinc-900/80 px-3.5 py-2.5 backdrop-blur-sm ${
					node.active
						? "border-emerald-500/40 shadow-[0_0_12px_rgba(52,211,153,0.1)]"
						: "border-zinc-200 dark:border-white/10"
				}`}
			>
				<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-zinc-800">
					<Icon
						className="size-4 text-zinc-500 dark:text-zinc-400"
						strokeWidth={1.5}
					/>
				</div>
				<div className="min-w-0">
					<div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-tight">
						{node.title}
					</div>
					<div className="text-[11px] text-zinc-500">{node.subtitle}</div>
				</div>
				<div className="ml-auto flex items-center gap-1 pl-2">
					<span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
					<span className="text-[10px] text-zinc-500">{node.agent}</span>
				</div>
			</div>
		</div>
	);
}

export function AnimatedOrgChart() {
	const [phase, setPhase] = useState(0);

	useEffect(() => {
		const timers = [
			setTimeout(() => setPhase(1), 300),
			setTimeout(() => setPhase(2), 800),
			setTimeout(() => setPhase(3), 1300),
			setTimeout(() => setPhase(4), 1800),
		];
		return () => timers.forEach(clearTimeout);
	}, []);

	return (
		<div className="relative rounded-2xl border border-zinc-100 bg-zinc-50/80 p-6 backdrop-blur-sm dark:border-white/5 dark:bg-zinc-900/30">
			{/* Title bar */}
			<div className="mb-6 flex items-center gap-3">
				<div className="flex gap-1.5">
					<span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
					<span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
					<span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
				</div>
				<span className="font-mono text-xs text-muted-foreground">
					company.yaml — org chart
				</span>
			</div>

			{/* SVG connection lines */}
			<svg
				className="pointer-events-none absolute inset-0 h-full w-full"
				style={{ zIndex: 0 }}
			>
				{/* CEO → CMO */}
				<line
					x1="50%"
					y1="88"
					x2="18%"
					y2="148"
					className="stroke-zinc-300 dark:stroke-zinc-700"
					strokeWidth={1}
					strokeDasharray={phase >= 2 ? "0" : "200"}
					strokeDashoffset={phase >= 2 ? "0" : "200"}
					style={{ transition: "stroke-dashoffset 0.6s ease-out 0.2s" }}
				/>
				{/* CEO → CTO */}
				<line
					x1="50%"
					y1="88"
					x2="50%"
					y2="148"
					className={phase >= 3 ? "stroke-emerald-500/50" : "stroke-zinc-700"}
					strokeWidth={phase >= 3 ? 1.5 : 1}
					strokeDasharray={phase >= 2 ? "0" : "200"}
					strokeDashoffset={phase >= 2 ? "0" : "200"}
					style={{
						transition: "stroke-dashoffset 0.6s ease-out 0.3s, stroke 0.3s",
					}}
				/>
				{/* CEO → COO */}
				<line
					x1="50%"
					y1="88"
					x2="82%"
					y2="148"
					className="stroke-zinc-300 dark:stroke-zinc-700"
					strokeWidth={1}
					strokeDasharray={phase >= 2 ? "0" : "200"}
					strokeDashoffset={phase >= 2 ? "0" : "200"}
					style={{ transition: "stroke-dashoffset 0.6s ease-out 0.4s" }}
				/>
				{/* CTO → Eng1 */}
				<line
					x1="50%"
					y1="208"
					x2="30%"
					y2="268"
					className={phase >= 4 ? "stroke-emerald-500/50" : "stroke-zinc-700"}
					strokeWidth={phase >= 4 ? 1.5 : 1}
					strokeDasharray={phase >= 3 ? "0" : "200"}
					strokeDashoffset={phase >= 3 ? "0" : "200"}
					style={{
						transition: "stroke-dashoffset 0.6s ease-out 0.2s, stroke 0.3s",
					}}
				/>
				{/* CTO → Eng2 */}
				<line
					x1="50%"
					y1="208"
					x2="70%"
					y2="268"
					className="stroke-zinc-300 dark:stroke-zinc-700"
					strokeWidth={1}
					strokeDasharray={phase >= 3 ? "0" : "200"}
					strokeDashoffset={phase >= 3 ? "0" : "200"}
					style={{ transition: "stroke-dashoffset 0.6s ease-out 0.3s" }}
				/>

				{/* Animated traveling dot on CTO → Eng1 line */}
				{phase >= 4 && (
					<circle r="3" fill="#34d399" opacity="0.8">
						<animateMotion
							dur="2s"
							repeatCount="indefinite"
							path="M 50 208 L 30 268"
							begin="0.5s"
						/>
					</circle>
				)}
			</svg>

			{/* Grid layout for org nodes */}
			<div className="relative z-10 flex flex-col gap-8">
				{/* Row 0: CEO */}
				<div className="flex justify-center">
					<div className="w-[180px]">
						<OrgCard node={nodes[0]} visible={phase >= 1} delay={0} />
					</div>
				</div>

				{/* Row 1: CMO, CTO, COO */}
				<div className="grid grid-cols-3 gap-3">
					<OrgCard node={nodes[1]} visible={phase >= 2} delay={100} />
					<OrgCard node={nodes[2]} visible={phase >= 2} delay={200} />
					<OrgCard node={nodes[3]} visible={phase >= 2} delay={300} />
				</div>

				{/* Row 2: Engineers (under CTO) */}
				<div className="mx-auto grid w-2/3 grid-cols-2 gap-3">
					<OrgCard node={nodes[4]} visible={phase >= 3} delay={100} />
					<OrgCard node={nodes[5]} visible={phase >= 3} delay={200} />
				</div>
			</div>

			{/* Subtle ambient glow */}
			<div
				className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-1000"
				style={{
					opacity: phase >= 3 ? 0.15 : 0,
					background:
						"radial-gradient(ellipse at 50% 60%, rgba(52,211,153,0.15) 0%, transparent 70%)",
				}}
			/>

			<style jsx>{`
				@keyframes pulse-glow {
					0%,
					100% {
						box-shadow: 0 0 4px rgba(52, 211, 153, 0.3);
					}
					50% {
						box-shadow: 0 0 12px rgba(52, 211, 153, 0.6);
					}
				}
			`}</style>
		</div>
	);
}
