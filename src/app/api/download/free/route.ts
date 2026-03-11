import { NextResponse } from "next/server";
import { getDownloadUrl } from "@/lib/downloads";
import { addToAudience, sendFreeDownloadEmail } from "@/lib/email";
import { getProductBySlug } from "@/lib/products";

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

	try {
		await addToAudience(email, ["free-download", `product:${slug}`]);
		await sendFreeDownloadEmail({
			to: email,
			productName: product.name,
			downloadUrl,
		});
	} catch (err) {
		console.error("[free-download] Email error:", err);
	}

	return NextResponse.json({ downloadUrl });
}
