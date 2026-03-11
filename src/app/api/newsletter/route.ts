import { NextResponse } from "next/server";
import { addToAudience } from "@/lib/email";

export async function POST(request: Request) {
	const body = (await request.json()) as { email?: string };
	const { email } = body;

	if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		return NextResponse.json(
			{ error: "Please enter a valid email address" },
			{ status: 400 },
		);
	}

	try {
		await addToAudience(email, ["newsletter"]);
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		if (message.includes("already exists")) {
			return NextResponse.json({ error: "You're already subscribed!" });
		}
		console.error("[newsletter] Error:", err);
		return NextResponse.json(
			{ error: "Something went wrong. Please try again." },
			{ status: 500 },
		);
	}

	return NextResponse.json({ success: true });
}
