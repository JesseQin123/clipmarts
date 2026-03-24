"use client";

import { useState } from "react";
import { useInView } from "@/hooks/use-in-view";

const categories = [
	{
		label: "Company Templates",
		command: "npx paperclipai company import --from ./sales-pipeline-hq/paperclip/",
	},
	{
		label: "Agent Skills",
		command: "npx paperclipai skill import --from ./account-strategist/",
	},
	{
		label: "CLAUDE.md",
		command: "npx paperclipai skill import --from ./content-creator-config/",
	},
	{
		label: "MCP",
		command: "npx paperclipai skill import --from ./marketing-mcp-bundle/",
	},
	{
		label: "Workflows",
		command: "npx paperclipai skill import --from ./bug-to-deploy/",
	},
];

function TerminalMock({ command, animKey }: { command: string; animKey: string }) {
	return (
		<div className="rounded-lg border border-zinc-200 bg-zinc-950 p-4 dark:border-white/10">
			<div className="mb-3 flex gap-1.5">
				<span className="h-2 w-2 rounded-full bg-zinc-700" />
				<span className="h-2 w-2 rounded-full bg-zinc-700" />
				<span className="h-2 w-2 rounded-full bg-zinc-700" />
			</div>
			<div className="font-mono text-xs leading-relaxed md:text-sm">
				<span className="text-zinc-500">$</span>{" "}
				<span
					key={animKey}
					className="animate-typewriter text-emerald-400"
					style={{ display: "inline-block" }}
				>
					{command}
				</span>
			</div>
		</div>
	);
}

export function CategoryTerminal() {
	const [activeTab, setActiveTab] = useState(0);
	const [ref, isInView] = useInView(0.1);

	return (
		<div
			ref={ref}
			style={{
				opacity: isInView ? 1 : 0,
				transform: isInView ? "translateY(0)" : "translateY(24px)",
				transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
			}}
		>
			<div className="flex flex-wrap gap-2">
				{categories.map((cat, i) => (
					<button
						key={cat.label}
						type="button"
						onClick={() => setActiveTab(i)}
						className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
							activeTab === i
								? "bg-emerald-600 text-white dark:bg-emerald-500"
								: "bg-zinc-100 text-muted-foreground hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
						}`}
					>
						{cat.label}
					</button>
				))}
			</div>
			<div className="mt-4">
				<TerminalMock
					command={categories[activeTab].command}
					animKey={`${activeTab}`}
				/>
			</div>
		</div>
	);
}
