"use client";

import { useEffect } from "react";

/**
 * Captures UTM parameters from the URL on first landing
 * and stores them in sessionStorage for attribution tracking.
 */
export function UtmCapture() {
	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const utmKeys = ["utm_source", "utm_medium", "utm_campaign"] as const;

		for (const key of utmKeys) {
			const value = params.get(key);
			if (value) {
				sessionStorage.setItem(key, value.slice(0, 256));
			}
		}
	}, []);

	return null;
}

/**
 * Read stored UTM params from sessionStorage.
 * Returns an object with utm_source, utm_medium, utm_campaign (or undefined).
 */
export function getStoredUtm(): Record<string, string | undefined> {
	if (typeof window === "undefined") return {};
	return {
		utm_source: sessionStorage.getItem("utm_source") ?? undefined,
		utm_medium: sessionStorage.getItem("utm_medium") ?? undefined,
		utm_campaign: sessionStorage.getItem("utm_campaign") ?? undefined,
	};
}
