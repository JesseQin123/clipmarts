import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { getDownloadUrl } from "@/lib/downloads";
import { getProductBySlug } from "@/lib/products";

function getSupabaseAdmin() {
	return createClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.SUPABASE_SECRET_KEY!,
	);
}

export async function POST(request: Request) {
	const body = (await request.json()) as { slug?: string; email?: string };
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

	// Record free download in Supabase
	const supabase = getSupabaseAdmin();
	await supabase.from("purchases").insert({
		email,
		product_slug: slug,
		amount_cents: 0,
		currency: "usd",
		status: "completed",
	});

	return NextResponse.json({ downloadUrl });
}
