"use client";

import { useEffect, useRef, useState } from "react";

export function useInView(threshold = 0.15) {
	const ref = useRef<HTMLDivElement>(null);
	const [isInView, setIsInView] = useState(false);

	useEffect(() => {
		// Respect prefers-reduced-motion: skip animations entirely
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setIsInView(true);
			return;
		}

		const el = ref.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsInView(true);
					observer.disconnect();
				}
			},
			{ threshold },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, [threshold]);

	return [ref, isInView] as const;
}
