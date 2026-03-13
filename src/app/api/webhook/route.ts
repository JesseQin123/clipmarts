import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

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
			// Record purchase in Supabase
			const supabase = getSupabaseAdmin();
			const userId = session.metadata?.userId;
			await supabase.from("purchases").insert({
				...(userId && { user_id: userId }),
				email,
				product_slug: slug,
				stripe_session_id: session.id,
				amount_cents: session.amount_total ?? 0,
				currency: session.currency ?? "usd",
				status: "completed",
			});
		}
	}

	return NextResponse.json({ received: true });
}
