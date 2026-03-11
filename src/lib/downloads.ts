const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://clipmarts.com";

export function getDownloadUrl(slug: string): string {
	return `${BASE_URL}/downloads/${slug}.zip`;
}
