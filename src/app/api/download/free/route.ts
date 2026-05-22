import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getDownloadUrl } from "@/lib/downloads";
import { getProductBySlug } from "@/lib/products";

function getSupabaseAdmin() {
	const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
	const key = process.env.SUPABASE_SECRET_KEY;
	if (!url || !key) {
		return null;
	}

	return createClient(url, key);
}

export async function POST(request: Request) {
	const body = (await request.json()) as {
		slug?: string;
		email?: string;
		utm_source?: string;
		utm_medium?: string;
		utm_campaign?: string;
	};
	const { slug, email } = body;

	if (!slug || !email) {
		return NextResponse.json(
			{ error: "Missing slug or email" },
			{ status: 400 },
		);
	}

	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		return NextResponse.json(
			{ error: "Invalid email address" },
			{ status: 400 },
		);
	}

	const product = getProductBySlug(slug);
	if (!product || product.price !== 0) {
		return NextResponse.json(
			{ error: "Product not found or not free" },
			{ status: 400 },
		);
	}

	const downloadUrl = getDownloadUrl(slug);

	// Record free download in Supabase when configured. The download itself is
	// still free and does not create a Stripe checkout session.
	const supabase = getSupabaseAdmin();
	const sanitize = (v?: string) =>
		v ? v.replace(/<[^>]*>/g, "").trim().slice(0, 256) || undefined : undefined;

	if (supabase) {
		const { error } = await supabase.from("purchases").insert({
			email,
			product_slug: slug,
			amount_cents: 0,
			currency: "usd",
			status: "completed",
			...(body.utm_source && { utm_source: sanitize(body.utm_source) }),
			...(body.utm_medium && { utm_medium: sanitize(body.utm_medium) }),
			...(body.utm_campaign && { utm_campaign: sanitize(body.utm_campaign) }),
		});

		if (error) {
			console.error("Failed to record free download:", error);
		}
	} else {
		console.warn("Supabase not configured; free download tracking skipped.");
	}

	return NextResponse.json({ downloadUrl });
}
