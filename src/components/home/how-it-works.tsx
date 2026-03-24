"use client";

import { Building2, Code2, Play, Settings } from "lucide-react";
import { Container } from "@/components/layout/container";
import { useInView } from "@/hooks/use-in-view";

function StepCard({
	number,
	title,
	description,
	children,
	delay,
	visible,
}: {
	number: number;
	title: string;
	description: string;
	children: React.ReactNode;
	delay: number;
	visible: boolean;
}) {
	return (
		<div
			className="flex flex-col items-center text-center"
			style={{
				opacity: visible ? 1 : 0,
				transform: visible ? "translateY(0)" : "translateY(24px)",
				transition: `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms`,
			}}
		>
			<div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white dark:bg-emerald-500">
				{number}
			</div>
			<div className="mb-4 w-full rounded-xl border border-border bg-card p-4">
				{children}
			</div>
			<h3 className="text-lg font-semibold tracking-tight">{title}</h3>
			<p className="mt-1 max-w-[28ch] text-sm leading-relaxed text-muted-foreground">
				{description}
			</p>
		</div>
	);
}

function MiniProductCard() {
	return (
		<div className="mx-auto w-full max-w-[200px] rounded-lg border border-border bg-card p-3">
			<div className="flex items-center gap-2">
				<div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-zinc-100 dark:bg-zinc-800">
					<Building2
						className="size-3.5 text-zinc-500 dark:text-zinc-400"
						strokeWidth={1.5}
					/>
				</div>
				<div className="min-w-0">
					<div className="text-xs font-semibold leading-tight">
						Sales Pipeline HQ
					</div>
					<div className="text-[10px] text-muted-foreground">
						Company Template
					</div>
				</div>
			</div>
			<div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
				<span>5 agents</span>
				<span className="font-semibold text-emerald-600 dark:text-emerald-400">
					$29
				</span>
			</div>
		</div>
	);
}

function TerminalMock({ visible }: { visible: boolean }) {
	return (
		<div className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-950 p-3">
			<div className="mb-2 flex gap-1.5">
				<span className="h-2 w-2 rounded-full bg-zinc-700" />
				<span className="h-2 w-2 rounded-full bg-zinc-700" />
				<span className="h-2 w-2 rounded-full bg-zinc-700" />
			</div>
			<div className="font-mono text-[11px] leading-relaxed">
				<span className="text-zinc-500">$</span>{" "}
				<span
					className={`text-emerald-400 ${visible ? "animate-typewriter" : ""}`}
					style={{ display: "inline-block" }}
				>
					npx paperclipai company import
				</span>
			</div>
		</div>
	);
}

function MiniOrgChart({ visible }: { visible: boolean }) {
	const agents = [
		{ label: "Lead", active: false, delay: 0 },
		{ label: "SDR", active: true, delay: 200 },
		{ label: "AE", active: true, delay: 400 },
		{ label: "Ops", active: false, delay: 600 },
	];

	return (
		<div className="flex flex-col items-center gap-2">
			{/* Manager node */}
			<div
				className="rounded-md border border-emerald-200 dark:border-emerald-400/30 bg-emerald-50/50 dark:bg-emerald-400/5 px-3 py-1.5 text-xs font-semibold"
				style={{
					opacity: visible ? 1 : 0,
					transition: "opacity 0.4s ease-out",
				}}
			>
				<Building2
					className="mx-auto size-3.5 text-emerald-600 dark:text-emerald-400"
					strokeWidth={1.5}
				/>
			</div>
			{/* Connector */}
			<div
				className="h-3 w-px bg-zinc-300 dark:bg-white/10"
				style={{
					opacity: visible ? 1 : 0,
					transition: "opacity 0.4s ease-out 0.2s",
				}}
			/>
			{/* Agent row */}
			<div className="flex gap-1.5">
				{agents.map((agent) => (
					<div
						key={agent.label}
						className={`flex h-7 w-7 items-center justify-center rounded-md border text-[9px] font-medium ${
							agent.active
								? "border-emerald-300 dark:border-emerald-400/40 bg-emerald-50 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-400"
								: "border-border bg-card text-muted-foreground"
						}`}
						style={{
							opacity: visible ? 1 : 0,
							transform: visible ? "scale(1)" : "scale(0.8)",
							transition: `opacity 0.4s ease-out ${300 + agent.delay}ms, transform 0.4s ease-out ${300 + agent.delay}ms`,
						}}
					>
						{agent.active && (
							<span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
						)}
						{!agent.active && agent.label.charAt(0)}
					</div>
				))}
			</div>
		</div>
	);
}

function ConnectingArrow({ visible }: { visible: boolean }) {
	return (
		<div className="hidden items-center md:flex">
			<svg
				width="48"
				height="24"
				viewBox="0 0 48 24"
				className="text-zinc-300 dark:text-zinc-700"
			>
				<line
					x1="0"
					y1="12"
					x2="40"
					y2="12"
					stroke="currentColor"
					strokeWidth={1.5}
					strokeDasharray={visible ? "0" : "48"}
					strokeDashoffset={visible ? "0" : "48"}
					style={{ transition: "stroke-dashoffset 0.8s ease-out 0.3s" }}
				/>
				<polygon
					points="38,7 48,12 38,17"
					fill="currentColor"
					style={{
						opacity: visible ? 1 : 0,
						transition: "opacity 0.3s ease-out 1s",
					}}
				/>
			</svg>
		</div>
	);
}

export function HowItWorks() {
	const [ref, isInView] = useInView(0.1);

	return (
		<section ref={ref} className="py-16 md:py-24">
			<Container>
				<div className="mb-10 text-center">
					<h2
						className="text-3xl font-bold tracking-tighter md:text-4xl"
						style={{
							opacity: isInView ? 1 : 0,
							transform: isInView ? "translateY(0)" : "translateY(16px)",
							transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
						}}
					>
						Three steps to a running AI team
					</h2>
					<p
						className="mt-2 text-muted-foreground"
						style={{
							opacity: isInView ? 1 : 0,
							transition: "opacity 0.5s ease-out 0.15s",
						}}
					>
						Browse. Import. Running — in under a minute.
					</p>
				</div>

				<div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
					<StepCard
						number={1}
						title="Browse"
						description="Find the AI team package that matches your business function."
						delay={0}
						visible={isInView}
					>
						<MiniProductCard />
					</StepCard>

					<ConnectingArrow visible={isInView} />

					<StepCard
						number={2}
						title="Import"
						description="One command deploys the full company into Paperclip."
						delay={200}
						visible={isInView}
					>
						<TerminalMock visible={isInView} />
					</StepCard>

					<ConnectingArrow visible={isInView} />

					<StepCard
						number={3}
						title="Running"
						description="Agents activate and start executing workflows immediately."
						delay={400}
						visible={isInView}
					>
						<MiniOrgChart visible={isInView} />
					</StepCard>
				</div>
			</Container>
		</section>
	);
}
