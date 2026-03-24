"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useInView } from "@/hooks/use-in-view";

interface AnimatedFAQProps {
	items: { question: string; answer: string }[];
}

export function AnimatedFAQ({ items }: AnimatedFAQProps) {
	const [openIndex, setOpenIndex] = useState<number | null>(null);
	const [ref, isInView] = useInView(0.1);

	return (
		<div ref={ref} className="space-y-3">
			{items.map((item, i) => {
				const isOpen = openIndex === i;
				return (
					<div
						key={item.question}
						className="rounded-2xl border border-border bg-card"
						style={{
							opacity: isInView ? 1 : 0,
							transform: isInView ? "translateY(0)" : "translateY(16px)",
							transition: `opacity 0.5s ease-out ${i * 80}ms, transform 0.5s ease-out ${i * 80}ms`,
						}}
					>
						<button
							type="button"
							onClick={() => setOpenIndex(isOpen ? null : i)}
							className="flex w-full items-center justify-between px-5 py-4 text-left"
						>
							<span className="text-base font-semibold">{item.question}</span>
							<ChevronDown
								className="size-4 shrink-0 text-muted-foreground transition-transform duration-300"
								style={{
									transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
								}}
							/>
						</button>
						<div
							className="grid transition-[grid-template-rows] duration-300 ease-out"
							style={{
								gridTemplateRows: isOpen ? "1fr" : "0fr",
							}}
						>
							<div className="overflow-hidden">
								<p className="px-5 pb-4 text-sm leading-6 text-muted-foreground">
									{item.answer}
								</p>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}
