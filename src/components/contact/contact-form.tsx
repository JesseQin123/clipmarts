"use client";

import { CheckCircle, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const REASONS = [
	{ value: "", label: "Select a reason..." },
	{ value: "general", label: "General Inquiry" },
	{ value: "product-support", label: "Product Support" },
	{ value: "payment-issue", label: "Payment Issue" },
	{ value: "refund-request", label: "Refund Request" },
	{ value: "bug-report", label: "Bug Report" },
] as const;

const PAYMENT_REASONS = ["payment-issue", "refund-request"];

export function ContactForm() {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [reason, setReason] = useState("");
	const [orderEmail, setOrderEmail] = useState("");
	const [stripeHint, setStripeHint] = useState("");
	const [message, setMessage] = useState("");
	const [status, setStatus] = useState<
		"idle" | "loading" | "success" | "error"
	>("idle");
	const [errorMessage, setErrorMessage] = useState("");

	const showPaymentFields = PAYMENT_REASONS.includes(reason);

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setStatus("loading");
		setErrorMessage("");

		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name,
					email,
					reason,
					...(showPaymentFields && { orderEmail, stripeHint }),
					message,
				}),
			});
			const data = (await res.json()) as {
				success?: boolean;
				error?: string;
			};

			if (data.error) {
				setStatus("error");
				setErrorMessage(data.error);
				return;
			}

			setStatus("success");
		} catch {
			setStatus("error");
			setErrorMessage("Something went wrong. Please try again.");
		}
	}

	if (status === "success") {
		return (
			<div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-8 text-center">
				<div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-emerald-400/10">
					<CheckCircle className="size-6 text-emerald-400" />
				</div>
				<h3 className="text-lg font-semibold">Message sent!</h3>
				<p className="mt-2 text-sm text-muted-foreground">
					We&apos;ll get back to you within 24 hours.
				</p>
			</div>
		);
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-4">
			<div className="space-y-1.5">
				<label htmlFor="name" className="text-sm font-medium">
					Name
				</label>
				<Input
					id="name"
					placeholder="Your name"
					value={name}
					onChange={(e) => setName(e.target.value)}
					required
				/>
			</div>

			<div className="space-y-1.5">
				<label htmlFor="email" className="text-sm font-medium">
					Email
				</label>
				<Input
					id="email"
					type="email"
					placeholder="you@example.com"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					required
				/>
			</div>

			<div className="space-y-1.5">
				<label htmlFor="reason" className="text-sm font-medium">
					Reason
				</label>
				<select
					id="reason"
					value={reason}
					onChange={(e) => setReason(e.target.value)}
					required
					className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
				>
					{REASONS.map((r) => (
						<option key={r.value} value={r.value}>
							{r.label}
						</option>
					))}
				</select>
			</div>

			{showPaymentFields && (
				<>
					<div className="space-y-1.5">
						<label htmlFor="orderEmail" className="text-sm font-medium">
							Order Email
							<span className="ml-1 text-xs text-muted-foreground">
								(optional)
							</span>
						</label>
						<Input
							id="orderEmail"
							type="email"
							placeholder="Email used for purchase"
							value={orderEmail}
							onChange={(e) => setOrderEmail(e.target.value)}
						/>
					</div>

					<div className="space-y-1.5">
						<label htmlFor="stripeHint" className="text-sm font-medium">
							Stripe Session ID or Card Last 4
							<span className="ml-1 text-xs text-muted-foreground">
								(optional)
							</span>
						</label>
						<Input
							id="stripeHint"
							placeholder="cs_test_... or 4242"
							value={stripeHint}
							onChange={(e) => setStripeHint(e.target.value)}
						/>
					</div>
				</>
			)}

			<div className="space-y-1.5">
				<label htmlFor="message" className="text-sm font-medium">
					Message
				</label>
				<Textarea
					id="message"
					placeholder="How can we help?"
					value={message}
					onChange={(e) => setMessage(e.target.value)}
					required
					rows={5}
					maxLength={5000}
				/>
			</div>

			{status === "error" && (
				<p className="text-sm text-red-400">{errorMessage}</p>
			)}

			<Button
				type="submit"
				disabled={status === "loading"}
				className="w-full bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400"
			>
				{status === "loading" ? (
					<Loader2 className="size-4 animate-spin" data-icon="inline-start" />
				) : (
					<Send className="size-4" data-icon="inline-start" />
				)}
				{status === "loading" ? "Sending..." : "Send Message"}
			</Button>
		</form>
	);
}
