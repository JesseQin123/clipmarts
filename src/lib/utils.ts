import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function formatCount(n: number): string {
	if (n >= 1000) {
		const k = n / 1000;
		return `${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}k`;
	}
	return n.toString();
}

export function formatRelativeDate(iso: string): string {
	const now = new Date();
	const date = new Date(iso);
	const diffMs = now.getTime() - date.getTime();
	const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

	if (diffDays < 1) return "today";
	if (diffDays === 1) return "yesterday";
	if (diffDays < 7) return `${diffDays} days ago`;
	if (diffDays < 30) {
		const weeks = Math.floor(diffDays / 7);
		return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`;
	}
	if (diffDays < 365) {
		const months = Math.floor(diffDays / 30);
		return `${months} ${months === 1 ? "month" : "months"} ago`;
	}
	const years = Math.floor(diffDays / 365);
	return `${years} ${years === 1 ? "year" : "years"} ago`;
}

export function deriveRating(downloads: number): number {
	const hash = ((downloads * 2654435761) >>> 0) % 100;
	return 4.0 + (hash / 100) * 1.0;
}
