import { Resend } from "resend";

let _resend: Resend | null = null;

function getResend(): Resend {
	if (!_resend) {
		_resend = new Resend(process.env.RESEND_API_KEY!);
	}
	return _resend;
}

export async function sendPurchaseEmail({
	to,
	productName,
	downloadUrl,
}: {
	to: string;
	productName: string;
	productSlug: string;
	downloadUrl: string;
}) {
	await getResend().emails.send({
		from: "ClipMarts <orders@clipmarts.com>",
		to,
		subject: `Your download is ready: ${productName}`,
		html: `
			<div style="font-family: system-ui, sans-serif; max-width: 480px; margin: 0 auto;">
				<h1 style="font-size: 20px;">Thanks for your purchase!</h1>
				<p>Your copy of <strong>${productName}</strong> is ready to download.</p>
				<a href="${downloadUrl}" style="display: inline-block; background: #00ff88; color: #000; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">Download Now</a>
				<p style="margin-top: 24px; font-size: 13px; color: #888;">This link will remain active. If you have any issues, reply to this email.</p>
				<hr style="border: none; border-top: 1px solid #333; margin: 24px 0;" />
				<p style="font-size: 12px; color: #666;">ClipMarts &mdash; AI Agent Marketplace</p>
			</div>
		`,
	});
}

export async function sendFreeDownloadEmail({
	to,
	productName,
	downloadUrl,
}: {
	to: string;
	productName: string;
	downloadUrl: string;
}) {
	await getResend().emails.send({
		from: "ClipMarts <downloads@clipmarts.com>",
		to,
		subject: `Your free download: ${productName}`,
		html: `
			<div style="font-family: system-ui, sans-serif; max-width: 480px; margin: 0 auto;">
				<h1 style="font-size: 20px;">Here's your download</h1>
				<p>Your copy of <strong>${productName}</strong> is ready.</p>
				<a href="${downloadUrl}" style="display: inline-block; background: #00ff88; color: #000; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">Download Now</a>
				<hr style="border: none; border-top: 1px solid #333; margin: 24px 0;" />
				<p style="font-size: 12px; color: #666;">ClipMarts &mdash; AI Agent Marketplace</p>
			</div>
		`,
	});
}

export async function addToAudience(email: string, tags?: string[]) {
	const audienceId = process.env.RESEND_AUDIENCE_ID;
	if (!audienceId) return;

	try {
		await getResend().contacts.create({
			audienceId,
			email,
			unsubscribed: false,
			...(tags && tags.length > 0 ? { firstName: tags.join(",") } : undefined),
		});
	} catch (err) {
		// Duplicate contact is not an error worth surfacing
		const message = err instanceof Error ? err.message : String(err);
		if (!message.includes("already exists")) {
			console.error("[addToAudience] Failed:", message);
		}
	}
}
