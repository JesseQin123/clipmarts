import { createHmac } from "node:crypto";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://clipmarts.com";
function getDownloadSecret(): string {
	const secret = process.env.DOWNLOAD_TOKEN_SECRET;
	if (!secret) {
		throw new Error(
			"DOWNLOAD_TOKEN_SECRET environment variable is required",
		);
	}
	return secret;
}

/**
 * Generate a time-limited download token for a product.
 * Token is valid for 24 hours.
 */
export function generateDownloadToken(slug: string): string {
	const expires = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
	const payload = `${slug}:${expires}`;
	const signature = createHmac("sha256", getDownloadSecret())
		.update(payload)
		.digest("hex")
		.slice(0, 32);
	return Buffer.from(`${payload}:${signature}`).toString("base64url");
}

/**
 * Verify a download token. Returns the slug if valid, null otherwise.
 */
export function verifyDownloadToken(token: string): string | null {
	try {
		const decoded = Buffer.from(token, "base64url").toString();
		const parts = decoded.split(":");
		if (parts.length !== 3) return null;

		const [slug, expiresStr, signature] = parts;
		const expires = Number(expiresStr);

		if (Date.now() > expires) return null;

		const expected = createHmac("sha256", getDownloadSecret())
			.update(`${slug}:${expiresStr}`)
			.digest("hex")
			.slice(0, 32);

		if (signature !== expected) return null;

		return slug;
	} catch {
		return null;
	}
}

/**
 * Get the download URL for a product (points to protected API route).
 */
export function getDownloadUrl(slug: string): string {
	const token = generateDownloadToken(slug);
	return `${BASE_URL}/api/download/${slug}?token=${token}`;
}
