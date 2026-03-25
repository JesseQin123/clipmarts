import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

function sanitizeUtm(value: string | undefined): string | undefined {
	if (!value) return undefined;
	return value.replace(/<[^>]*>/g, "").trim().slice(0, 256) || undefined;
}

function getSupabaseAdmin() {
	return createClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.SUPABASE_SECRET_KEY!,
	);
}

export async function POST(request: Request) {
	const body = await request.text();
	const signature = request.headers.get("stripe-signature");

	if (!signature) {
		return NextResponse.json({ error: "Missing signature" }, { status: 400 });
	}

	let event;
	try {
		event = getStripe().webhooks.constructEvent(
			body,
			signature,
			process.env.STRIPE_WEBHOOK_SECRET!,
		);
	} catch {
		return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
	}

	if (event.type === "checkout.session.completed") {
		const session = event.data.object;
		const slug = session.metadata?.productSlug;
		const email = session.customer_email;

		if (slug && email) {
			const supabase = getSupabaseAdmin();

			// Idempotency check: skip if already processed
			const { data: existing } = await supabase
				.from("purchases")
				.select("id")
				.eq("stripe_session_id", session.id)
				.maybeSingle();

			if (existing) {
				return NextResponse.json({ received: true });
			}

			const userId = session.metadata?.userId;
			const utmSource = sanitizeUtm(session.metadata?.utm_source);
			const utmMedium = sanitizeUtm(session.metadata?.utm_medium);
			const utmCampaign = sanitizeUtm(session.metadata?.utm_campaign);

			const { error } = await supabase.from("purchases").insert({
				...(userId && { user_id: userId }),
				email,
				product_slug: slug,
				stripe_session_id: session.id,
				amount_cents: session.amount_total ?? 0,
				currency: session.currency ?? "usd",
				status: "completed",
				...(utmSource && { utm_source: utmSource }),
				...(utmMedium && { utm_medium: utmMedium }),
				...(utmCampaign && { utm_campaign: utmCampaign }),
			});

			if (error) {
				console.error("Failed to record purchase:", error);
				return NextResponse.json(
					{ error: "DB insert failed" },
					{ status: 500 },
				);
			}
		}
	}

	return NextResponse.json({ received: true });
}
