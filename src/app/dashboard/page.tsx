import { Download, Package, ShoppingBag } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Container } from "@/components/layout/container";
import { getDownloadUrl } from "@/lib/downloads";
import { getProductBySlug } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
	title: "Your Purchases",
	description: "View your purchase history and re-download products.",
};

interface Purchase {
	id: string;
	product_slug: string;
	amount_cents: number;
	currency: string;
	status: string;
	created_at: string;
}

export default async function DashboardPage() {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) {
		redirect("/auth/sign-in");
	}

	const { data: purchases } = await supabase
		.from("purchases")
		.select("*")
		.eq("user_id", user.id)
		.order("created_at", { ascending: false });

	const purchasesWithProducts = (purchases as Purchase[] | null)?.map((p) => ({
		...p,
		product: getProductBySlug(p.product_slug),
		downloadUrl: getDownloadUrl(p.product_slug),
	}));

	return (
		<Container className="py-16 md:py-24">
			<div className="mx-auto max-w-2xl">
				<div className="flex items-center gap-3">
					<div className="flex size-10 items-center justify-center rounded-full bg-emerald-400/10">
						<Package className="size-5 text-emerald-400" />
					</div>
					<div>
						<h1 className="text-2xl font-bold tracking-tight md:text-3xl">
							Your Purchases
						</h1>
						<p className="text-sm text-muted-foreground">{user.email}</p>
					</div>
				</div>

				{!purchasesWithProducts || purchasesWithProducts.length === 0 ? (
					<div className="mt-12 rounded-xl border border-border p-12 text-center">
						<ShoppingBag className="mx-auto size-10 text-muted-foreground/50" />
						<h2 className="mt-4 text-lg font-semibold">No purchases yet</h2>
						<p className="mt-2 text-sm text-muted-foreground">
							Browse our marketplace to find templates, skills, and more.
						</p>
						<Link
							href="/browse"
							className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
						>
							Browse Marketplace
						</Link>
					</div>
				) : (
					<div className="mt-8 space-y-3">
						{purchasesWithProducts.map((purchase) => (
							<div
								key={purchase.id}
								className="flex items-center justify-between rounded-xl border border-border p-4 transition-colors hover:border-emerald-400/30"
							>
								<div className="min-w-0 flex-1">
									{purchase.product ? (
										<Link
											href={`/product/${purchase.product_slug}`}
											className="font-medium transition-colors hover:text-emerald-400"
										>
											{purchase.product.name}
										</Link>
									) : (
										<span className="font-medium">
											{purchase.product_slug}
										</span>
									)}
									<div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
										<span>
											{new Date(purchase.created_at).toLocaleDateString(
												"en-US",
												{
													year: "numeric",
													month: "short",
													day: "numeric",
												},
											)}
										</span>
										<span>
											{purchase.amount_cents === 0
												? "Free"
												: `$${(purchase.amount_cents / 100).toFixed(0)}`}
										</span>
									</div>
								</div>

								<a
									href={purchase.downloadUrl}
									className="flex items-center gap-1.5 rounded-lg bg-emerald-400/10 px-3 py-1.5 text-sm font-medium text-emerald-400 transition-colors hover:bg-emerald-400/20"
								>
									<Download className="size-3.5" />
									Download
								</a>
							</div>
						))}
					</div>
				)}

				<p className="mt-8 text-xs text-muted-foreground">
					Only purchases made while signed in appear here. Need help?{" "}
					<Link href="/contact" className="underline hover:text-foreground">
						Contact us
					</Link>
					.
				</p>
			</div>
		</Container>
	);
}
