import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

function getSupabaseAdmin() {
	return createClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.SUPABASE_SECRET_KEY!,
	);
}

export async function POST(request: Request) {
	const body = (await request.json()) as { email?: string };
	const { email } = body;

	if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		return NextResponse.json(
			{ error: "Please enter a valid email address" },
			{ status: 400 },
		);
	}

	const supabase = getSupabaseAdmin();
	const { error } = await supabase.from("subscribers").upsert(
		{ email },
		{ onConflict: "email" },
	);

	if (error) {
		console.error("[newsletter] Error:", error);
		return NextResponse.json(
			{ error: "Something went wrong. Please try again." },
			{ status: 500 },
		);
	}

	return NextResponse.json({ success: true });
}
