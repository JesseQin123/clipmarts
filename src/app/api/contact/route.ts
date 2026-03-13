import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

function getSupabaseAdmin() {
	return createClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.SUPABASE_SECRET_KEY!,
	);
}

const VALID_REASONS = [
	"general",
	"product-support",
	"payment-issue",
	"refund-request",
	"bug-report",
] as const;

type Reason = (typeof VALID_REASONS)[number];

interface ContactBody {
	name?: string;
	email?: string;
	reason?: string;
	orderEmail?: string;
	stripeHint?: string;
	message?: string;
}

export async function POST(request: Request) {
	const body = (await request.json()) as ContactBody;
	const { name, email, reason, orderEmail, stripeHint, message } = body;

	if (!name || !name.trim()) {
		return NextResponse.json(
			{ error: "Name is required" },
			{ status: 400 },
		);
	}

	if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		return NextResponse.json(
			{ error: "Please enter a valid email address" },
			{ status: 400 },
		);
	}

	if (!reason || !VALID_REASONS.includes(reason as Reason)) {
		return NextResponse.json(
			{ error: "Please select a valid reason" },
			{ status: 400 },
		);
	}

	if (!message || !message.trim()) {
		return NextResponse.json(
			{ error: "Message is required" },
			{ status: 400 },
		);
	}

	if (message.length > 5000) {
		return NextResponse.json(
			{ error: "Message must be under 5000 characters" },
			{ status: 400 },
		);
	}

	const supabase = getSupabaseAdmin();
	const { error } = await supabase.from("contact_messages").insert({
		name: name.trim(),
		email: email.trim(),
		reason,
		order_email: orderEmail?.trim() || null,
		stripe_session_id_hint: stripeHint?.trim() || null,
		message: message.trim(),
	});

	if (error) {
		console.error("[contact] Error:", error);
		return NextResponse.json(
			{ error: "Something went wrong. Please try again." },
			{ status: 500 },
		);
	}

	// Send email notification via Resend
	if (process.env.RESEND_API_KEY) {
		try {
			await fetch("https://api.resend.com/emails", {
				method: "POST",
				headers: {
					Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					from: process.env.RESEND_FROM_EMAIL || "ClipMarts <onboarding@resend.dev>",
					to: "jesse@solounicorn.club",
					subject: `[ClipMarts] ${reason} from ${name!.trim()}`,
					text: [
						`Name: ${name!.trim()}`,
						`Email: ${email}`,
						`Reason: ${reason}`,
						...(orderEmail ? [`Order Email: ${orderEmail}`] : []),
						...(stripeHint ? [`Stripe Hint: ${stripeHint}`] : []),
						"",
						`Message:\n${message!.trim()}`,
					].join("\n"),
				}),
			});
		} catch (emailErr) {
			console.error("[contact] Email notification failed:", emailErr);
		}
	}

	return NextResponse.json({ success: true });
}
