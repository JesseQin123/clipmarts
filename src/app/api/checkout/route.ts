import { NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/products";
import { getStripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
	const body = (await request.json()) as {
		slug?: string;
		utm_source?: string;
		utm_medium?: string;
		utm_campaign?: string;
	};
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

	// Pre-fill email if user is authenticated
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	// Map product price to Stripe Price ID from env
	const priceIdMap: Record<number, string | undefined> = {
		9: process.env.STRIPE_PRICE_STARTER,
		29: process.env.STRIPE_PRICE_PRO,
		79: process.env.STRIPE_PRICE_ENTERPRISE,
	};
	const stripePriceId = priceIdMap[product.price];

	if (!stripePriceId) {
		return NextResponse.json(
			{ error: "Price not configured" },
			{ status: 500 },
		);
	}

	const session = await getStripe().checkout.sessions.create({
		mode: "payment",
		line_items: [{ price: stripePriceId, quantity: 1 }],
		success_url: `${baseUrl}/product/${slug}/success?session_id={CHECKOUT_SESSION_ID}`,
		cancel_url: `${baseUrl}/product/${slug}`,
		metadata: {
			productSlug: slug,
			...(user?.id && { userId: user.id }),
			...(body.utm_source && {
				utm_source: body.utm_source.replace(/<[^>]*>/g, "").trim().slice(0, 256),
			}),
			...(body.utm_medium && {
				utm_medium: body.utm_medium.replace(/<[^>]*>/g, "").trim().slice(0, 256),
			}),
			...(body.utm_campaign && {
				utm_campaign: body.utm_campaign.replace(/<[^>]*>/g, "").trim().slice(0, 256),
			}),
		},
		...(user?.email && { customer_email: user.email }),
	});

	return NextResponse.json({ url: session.url });
}
