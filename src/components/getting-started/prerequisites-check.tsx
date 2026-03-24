"use client";

import { Check } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

const items = [
	<>
		<strong>Paperclip</strong> running locally or on a server —{" "}
		<code className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-xs dark:bg-emerald-900/40">
			npx paperclipai onboard --yes
		</code>
	</>,
	<>
		<strong>Node.js 18+</strong> for the Paperclip CLI
	</>,
];

export function PrerequisitesCheck() {
	const [ref, isInView] = useInView(0.15);

	return (
		<div
			ref={ref}
			className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-900/50 dark:bg-emerald-950/20"
		>
			<h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
				Prerequisites
			</h2>
			<ul className="mt-3 space-y-2 text-sm text-emerald-700 dark:text-emerald-400">
				{items.map((item, i) => (
					<li key={i} className="flex items-start gap-2">
						<Check
							className="mt-0.5 size-4 shrink-0"
							style={{
								opacity: isInView ? 1 : 0,
								transform: isInView ? "scale(1)" : "scale(0)",
								transition: `opacity 0.4s ease-out ${i * 200}ms, transform 0.4s ease-out ${i * 200}ms`,
							}}
						/>
						<span>{item}</span>
					</li>
				))}
			</ul>
		</div>
	);
}
