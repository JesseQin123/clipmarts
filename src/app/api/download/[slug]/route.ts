import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { verifyDownloadToken } from "@/lib/downloads";
import { getProductBySlug } from "@/lib/products";
import { createClient as createServerClient } from "@/lib/supabase/server";

function getSupabaseAdmin() {
	return createClient(
		process.env.NEXT_PUBLIC_SUPABASE_URL!,
		process.env.SUPABASE_SECRET_KEY!,
	);
}

export async function GET(
	request: Request,
	{ params }: { params: Promise<{ slug: string }> },
) {
	const { slug } = await params;
	const url = new URL(request.url);
	const token = url.searchParams.get("token");

	// Validate product exists
	const product = getProductBySlug(slug);
	if (!product) {
		return NextResponse.json({ error: "Product not found" }, { status: 404 });
	}

	// --- Authorization check ---
	let authorized = false;

	// Method 1: Valid download token (generated after purchase/free download)
	if (token) {
		const tokenSlug = verifyDownloadToken(token);
		if (tokenSlug === slug) {
			authorized = true;
		}
	}

	// Method 2: Authenticated user with a purchase record
	if (!authorized) {
		try {
			const supabase = await createServerClient();
			const {
				data: { user },
			} = await supabase.auth.getUser();

			if (user) {
				const admin = getSupabaseAdmin();
				const { data: purchase } = await admin
					.from("purchases")
					.select("id")
					.eq("user_id", user.id)
					.eq("product_slug", slug)
					.eq("status", "completed")
					.limit(1)
					.single();

				if (purchase) {
					authorized = true;
				}
			}
		} catch {
			// Not authenticated — that's fine, token check already happened
		}
	}

	if (!authorized) {
		return NextResponse.json(
			{ error: "Purchase required. Please buy this product first." },
			{ status: 403 },
		);
	}

	// --- Serve the file ---
	const filePath = join(process.cwd(), "private", "downloads", `${slug}.zip`);

	if (!existsSync(filePath)) {
		return NextResponse.json(
			{ error: "File not available. Please contact support." },
			{ status: 404 },
		);
	}

	const fileBuffer = await readFile(filePath);

	return new NextResponse(fileBuffer, {
		headers: {
			"Content-Type": "application/zip",
			"Content-Disposition": `attachment; filename="${slug}.zip"`,
			"Content-Length": fileBuffer.byteLength.toString(),
			"Cache-Control": "no-store",
		},
	});
}
