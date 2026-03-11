import { NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/products";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
	const body = (await request.json()) as { slug?: string };
	const slug = body.slug;

	if (!slug) {
		return NextResponse.json(
			{ error: "Missing product slug" },
			{ status: 400 },
		);
	}

	const product = getProductBySlug(slug);
	if (!product) {
		return NextResponse.json({ error: "Product not found" }, { status: 404 });
	}

	if (product.price === 0) {
		return NextResponse.json(
			{ error: "This product is free" },
			{ status: 400 },
		);
	}

	const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://clipmarts.com";

	const session = await getStripe().checkout.sessions.create({
		mode: "payment",
		line_items: [{ price: product.stripePriceId, quantity: 1 }],
		success_url: `${baseUrl}/product/${slug}/success?session_id={CHECKOUT_SESSION_ID}`,
		cancel_url: `${baseUrl}/product/${slug}`,
		metadata: { productSlug: slug },
	});

	return NextResponse.json({ url: session.url });
}
