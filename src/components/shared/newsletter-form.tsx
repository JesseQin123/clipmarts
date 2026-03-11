"use client";

import { Loader2, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface NewsletterFormProps {
	variant: "inline" | "stacked";
}

export function NewsletterForm({ variant }: NewsletterFormProps) {
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState<
		"idle" | "loading" | "success" | "error"
	>("idle");
	const [message, setMessage] = useState("");

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setStatus("loading");
		setMessage("");

		try {
			const res = await fetch("/api/newsletter", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email }),
			});
			const data = (await res.json()) as {
				success?: boolean;
				error?: string;
			};

			if (data.error) {
				setStatus("error");
				setMessage(data.error);
				return;
			}

			setStatus("success");
			setMessage("You're in! We'll keep you posted.");
			setEmail("");
		} catch {
			setStatus("error");
			setMessage("Something went wrong. Please try again.");
		}
	}

	if (status === "success") {
		return (
			<p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
				{message}
			</p>
		);
	}

	if (variant === "stacked") {
		return (
			<div className="mt-6">
				<p className="text-sm text-muted-foreground">
					Get notified when we drop new templates and tools.
				</p>
				<form onSubmit={handleSubmit} className="mt-3 space-y-3">
					<Input
						type="email"
						placeholder="you@example.com"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
					/>
					<Button
						type="submit"
						disabled={status === "loading"}
						className="w-full bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400"
					>
						{status === "loading" ? (
							<Loader2
								className="size-4 animate-spin"
								data-icon="inline-start"
							/>
						) : (
							<Mail data-icon="inline-start" />
						)}
						{status === "loading" ? "Subscribing..." : "Subscribe"}
					</Button>
					{status === "error" && (
						<p className="text-sm text-red-400">{message}</p>
					)}
				</form>
			</div>
		);
	}

	return (
		<form onSubmit={handleSubmit} className="flex items-center gap-2">
			<Input
				type="email"
				placeholder="you@example.com"
				value={email}
				onChange={(e) => setEmail(e.target.value)}
				required
				className="max-w-xs"
			/>
			<Button
				type="submit"
				disabled={status === "loading"}
				className="shrink-0 bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400"
			>
				{status === "loading" ? (
					<Loader2 className="size-4 animate-spin" />
				) : (
					"Subscribe"
				)}
			</Button>
			{status === "error" && <p className="text-sm text-red-400">{message}</p>}
		</form>
	);
}
