"use client";

import { Download, Loader2, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface BuyButtonProps {
	product: {
		slug: string;
		price: number;
		name: string;
	};
}

function FreeDownloadButton({ product }: BuyButtonProps) {
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	async function handleDownload(e: React.FormEvent) {
		e.preventDefault();
		setLoading(true);
		setError("");

		try {
			const freeUtm: Record<string, string> = {};
			for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
				const val = sessionStorage.getItem(key);
				if (val) freeUtm[key] = val;
			}
			const res = await fetch("/api/download/free", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ slug: product.slug, email, ...freeUtm }),
			});
			const data = (await res.json()) as {
				downloadUrl?: string;
				error?: string;
			};

			if (!res.ok || data.error) {
				setError(data.error ?? "Something went wrong");
				return;
			}

			if (data.downloadUrl) {
				window.location.href = data.downloadUrl;
			}
		} catch {
			setError("Something went wrong. Please try again.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="mt-6">
			<Dialog>
				<DialogTrigger
					render={
						<Button
							variant="outline"
							size="lg"
							className="w-full transition active:scale-[0.98]"
						/>
					}
				>
					<Download data-icon="inline-start" />
					Download Free
				</DialogTrigger>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Download {product.name}</DialogTitle>
						<DialogDescription>
							Enter your email to get the download link. Free template
							downloads record email, product, and optional UTM fields only; no
							Stripe checkout is created.
						</DialogDescription>
					</DialogHeader>
					<form onSubmit={handleDownload} className="space-y-4">
						<Input
							type="email"
							placeholder="you@example.com"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
						{error && <p className="text-sm text-red-400">{error}</p>}
						<Button
							type="submit"
							disabled={loading}
							className="w-full bg-emerald-600 dark:bg-emerald-400 text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-300"
						>
							{loading ? (
								<>
									<Loader2
										className="size-4 animate-spin"
										data-icon="inline-start"
									/>
									Sending...
								</>
							) : (
								<>
									<Download data-icon="inline-start" />
									Get Download
								</>
							)}
						</Button>
					</form>
				</DialogContent>
			</Dialog>
		</div>
	);
}

function BuyButton({ product }: BuyButtonProps) {
	const [loading, setLoading] = useState(false);

	async function handleBuy() {
		setLoading(true);
		try {
			const utm: Record<string, string> = {};
			for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
				const val = sessionStorage.getItem(key);
				if (val) utm[key] = val;
			}
			const res = await fetch("/api/checkout", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ slug: product.slug, ...utm }),
			});
			const data = (await res.json()) as { url?: string; error?: string };
			if (data.url) {
				window.location.href = data.url;
			}
		} finally {
			setLoading(false);
		}
	}

	if (product.price === 0) {
		return <FreeDownloadButton product={product} />;
	}

	return (
		<div className="mt-6">
			<button
				onClick={handleBuy}
				disabled={loading}
				className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 dark:bg-emerald-400 px-4 font-semibold text-zinc-950 transition active:scale-[0.98] hover:bg-emerald-500 dark:hover:bg-emerald-300 disabled:pointer-events-none disabled:opacity-50"
			>
				{loading ? (
					<>
						<Loader2 className="size-4 animate-spin" />
						Processing...
					</>
				) : (
					<>
						<ShoppingCart className="size-4" />
						Buy Now &mdash; ${product.price}
					</>
				)}
			</button>
		</div>
	);
}

export { BuyButton };
