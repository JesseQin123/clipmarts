import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getDownloadUrl } from "@/lib/downloads";
import { addToAudience, sendPurchaseEmail } from "@/lib/email";
import { getProductBySlug } from "@/lib/products";
import { getStripe } from "@/lib/stripe";

function getSupabaseAdmin() {
	return createClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.SUPABASE_SERVICE_ROLE_KEY!,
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
			const product = getProductBySlug(slug);
			const downloadUrl = getDownloadUrl(slug);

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

			try {
				await sendPurchaseEmail({
					to: email,
					productName: product?.name ?? slug,
					productSlug: slug,
					downloadUrl,
				});
				await addToAudience(email, ["customer", `product:${slug}`]);
			} catch (err) {
				console.error("[webhook] Email/audience error:", err);
			}
		}
	}

	return NextResponse.json({ received: true });
}
