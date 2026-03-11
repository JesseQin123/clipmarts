"use client";

import { Download, Loader2, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface BuyButtonProps {
	product: {
		slug: string;
		price: number;
		name: string;
	};
}

function BuyButton({ product }: BuyButtonProps) {
	const [loading, setLoading] = useState(false);

	async function handleBuy() {
		setLoading(true);
		try {
			const res = await fetch("/api/checkout", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ slug: product.slug }),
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
		return (
			<div className="mt-6">
				<Button
					variant="outline"
					size="lg"
					className="w-full active:scale-[0.98] transition"
					render={<Link href="#download" />}
				>
					<Download data-icon="inline-start" />
					Download Free
				</Button>
			</div>
		);
	}

	return (
		<div className="mt-6">
			<button
				onClick={handleBuy}
				disabled={loading}
				className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 font-semibold text-zinc-950 transition active:scale-[0.98] hover:bg-emerald-300 disabled:pointer-events-none disabled:opacity-50"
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
