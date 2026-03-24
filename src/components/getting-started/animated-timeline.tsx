"use client";

import { Building2, Download, Terminal, Upload } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

function TerminalMock({ command, visible }: { command: string; visible: boolean }) {
	return (
		<div className="rounded-lg border border-zinc-200 bg-zinc-950 p-3 dark:border-white/10">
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
					{command}
				</span>
			</div>
		</div>
	);
}

function FileIcon({ visible }: { visible: boolean }) {
	return (
		<div className="flex items-center justify-center py-4">
			<div
				className="flex size-16 items-center justify-center rounded-2xl border border-border bg-card"
				style={{
					opacity: visible ? 1 : 0,
					transform: visible ? "scale(1)" : "scale(0.5)",
					transition: "opacity 0.5s ease-out 0.3s, transform 0.5s ease-out 0.3s",
				}}
			>
				<Download className="size-7 text-emerald-600 dark:text-emerald-400" />
			</div>
		</div>
	);
}

function MiniOrgChart({ visible }: { visible: boolean }) {
	const agents = [
		{ label: "CEO", delay: 0 },
		{ label: "SDR", delay: 200 },
		{ label: "AE", delay: 400 },
		{ label: "Ops", delay: 600 },
	];

	return (
		<div className="flex flex-col items-center gap-2 py-2">
			<div
				className="rounded-md border border-emerald-200 bg-emerald-50/50 px-3 py-1.5 text-xs font-semibold dark:border-emerald-400/30 dark:bg-emerald-400/5"
				style={{
					opacity: visible ? 1 : 0,
					transition: "opacity 0.4s ease-out 0.3s",
				}}
			>
				<Building2
					className="mx-auto size-3.5 text-emerald-600 dark:text-emerald-400"
					strokeWidth={1.5}
				/>
			</div>
			<div
				className="h-3 w-px bg-zinc-300 dark:bg-white/10"
				style={{
					opacity: visible ? 1 : 0,
					transition: "opacity 0.4s ease-out 0.5s",
				}}
			/>
			<div className="flex gap-1.5">
				{agents.map((agent) => (
					<div
						key={agent.label}
						className="flex size-8 items-center justify-center rounded-md border border-emerald-300 bg-emerald-50 text-[9px] font-medium text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-400"
						style={{
							opacity: visible ? 1 : 0,
							transform: visible ? "scale(1)" : "scale(0.7)",
							transition: `opacity 0.4s ease-out ${600 + agent.delay}ms, transform 0.4s ease-out ${600 + agent.delay}ms`,
						}}
					>
						{agent.label}
					</div>
				))}
			</div>
		</div>
	);
}

const steps = [
	{
		number: 1,
		icon: Download,
		title: "Download & extract",
		label: "Unzip the product files",
	},
	{
		number: 2,
		icon: Upload,
		title: "Import into Paperclip",
		label: "One command deploys everything",
	},
	{
		number: 3,
		icon: Terminal,
		title: "Configure & run",
		label: "Agents start working immediately",
	},
];

export function AnimatedTimeline() {
	const [ref, isInView] = useInView(0.1);

	return (
		<div ref={ref} className="space-y-0">
			{steps.map((step, i) => (
				<div key={step.number} className="relative flex gap-6">
					{/* Vertical line + circle */}
					<div className="flex flex-col items-center">
						<div
							className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white dark:bg-emerald-500"
							style={{
								opacity: isInView ? 1 : 0,
								transform: isInView ? "scale(1)" : "scale(0.5)",
								transition: `opacity 0.4s ease-out ${i * 200}ms, transform 0.4s ease-out ${i * 200}ms`,
							}}
						>
							{step.number}
						</div>
						{i < steps.length - 1 && (
							<div
								className="w-px flex-1 bg-emerald-200 dark:bg-emerald-400/20"
								style={{
									opacity: isInView ? 1 : 0,
									transition: `opacity 0.6s ease-out ${i * 200 + 200}ms`,
								}}
							/>
						)}
					</div>

					{/* Content */}
					<div
						className="flex-1 pb-10"
						style={{
							opacity: isInView ? 1 : 0,
							transform: isInView ? "translateY(0)" : "translateY(16px)",
							transition: `opacity 0.5s ease-out ${i * 200 + 100}ms, transform 0.5s ease-out ${i * 200 + 100}ms`,
						}}
					>
						<h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
						<p className="mt-1 text-sm text-muted-foreground">{step.label}</p>
						<div className="mt-4">
							{step.number === 1 && <FileIcon visible={isInView} />}
							{step.number === 2 && (
								<TerminalMock
									command="npx paperclipai company import"
									visible={isInView}
								/>
							)}
							{step.number === 3 && <MiniOrgChart visible={isInView} />}
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
