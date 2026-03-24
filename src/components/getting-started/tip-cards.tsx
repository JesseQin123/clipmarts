"use client";

import { Building2, FileCode, Globe, TestTube } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

const tips = [
	{ icon: TestTube, label: "Dry run with --dry-run" },
	{ icon: Building2, label: "Import into existing company" },
	{ icon: Globe, label: "REST API import available" },
	{ icon: FileCode, label: "Works without Paperclip too" },
];

export function TipCards() {
	const [ref, isInView] = useInView(0.1);

	return (
		<div ref={ref} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
			{tips.map((tip, i) => (
				<div
					key={tip.label}
					className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
					style={{
						opacity: isInView ? 1 : 0,
						transform: isInView ? "translateY(0)" : "translateY(16px)",
						transition: `opacity 0.5s ease-out ${i * 80}ms, transform 0.5s ease-out ${i * 80}ms`,
					}}
				>
					<tip.icon className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
					<span className="text-sm font-medium">{tip.label}</span>
				</div>
			))}
		</div>
	);
}
