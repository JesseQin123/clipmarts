import { ArrowLeft, CheckCircle, Download } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Container } from "@/components/layout/container";
import { getDownloadUrl } from "@/lib/downloads";
import { getProductBySlug } from "@/lib/products";
import { getStripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

interface PageProps {
	params: Promise<{ slug: string }>;
	searchParams: Promise<{ session_id?: string }>;
}

export default async function SuccessPage({ params, searchParams }: PageProps) {
	const { slug } = await params;
	const { session_id } = await searchParams;

	if (!session_id) {
		redirect(`/product/${slug}`);
	}

	const product = getProductBySlug(slug);
	if (!product) {
		redirect(`/product/${slug}`);
	}

	let valid = false;
	try {
		const session = await getStripe().checkout.sessions.retrieve(session_id);
		valid =
			session.status === "complete" && session.metadata?.productSlug === slug;
	} catch {
		// Invalid session ID
	}

	if (!valid) {
		redirect(`/product/${slug}`);
	}

	// Associate purchase with logged-in user if authenticated
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (user) {
		await supabase
			.from("purchases")
			.update({ user_id: user.id })
			.eq("stripe_session_id", session_id)
			.is("user_id", null);
	}

	const downloadUrl = getDownloadUrl(slug);

	return (
		<Container className="flex min-h-[60vh] items-center justify-center py-16">
			<div className="mx-auto max-w-md text-center">
				<div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-emerald-400/10">
					<CheckCircle className="size-8 text-emerald-400" />
				</div>

				<h1 className="text-2xl font-bold tracking-tight md:text-3xl">
					Purchase Complete
				</h1>

				<p className="mt-3 text-muted-foreground">
					Your copy of{" "}
					<span className="font-medium text-foreground">{product.name}</span> is
					ready to download.
				</p>

				<a
					href={downloadUrl}
					className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-8 py-3 font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 active:scale-[0.98]"
				>
					<Download className="size-4" />
					Download Now
				</a>

				<p className="mt-4 text-sm text-muted-foreground">
					We also sent a confirmation email with the download link.
				</p>

				<Link
					href="/browse"
					className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
				>
					<ArrowLeft className="size-3.5" />
					Back to marketplace
				</Link>
			</div>
		</Container>
	);
}
