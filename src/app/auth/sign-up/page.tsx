"use client";

import { UserPlus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export default function SignUpPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState(false);

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError("");
		setLoading(true);

		const supabase = createClient();
		if (!supabase) {
			setError("Authentication is not configured");
			setLoading(false);
			return;
		}
		const { error: authError } = await supabase.auth.signUp({
			email,
			password,
			options: {
				emailRedirectTo: `${window.location.origin}/auth/callback`,
			},
		});

		if (authError) {
			setError(authError.message);
			setLoading(false);
			return;
		}

		setSuccess(true);
		setLoading(false);
	}

	if (success) {
		return (
			<Container className="flex min-h-[70vh] items-center justify-center py-16">
				<div className="max-w-sm text-center">
					<h1 className="text-2xl font-bold tracking-tight">
						Check Your Email
					</h1>
					<p className="mt-3 text-muted-foreground">
						We sent a confirmation link to{" "}
						<span className="font-medium text-foreground">{email}</span>. Click
						it to activate your account.
					</p>
					<Link
						href="/auth/sign-in"
						className="mt-6 inline-block text-sm text-emerald-400 hover:text-emerald-300"
					>
						Back to sign in
					</Link>
				</div>
			</Container>
		);
	}

	return (
		<Container className="flex min-h-[70vh] items-center justify-center py-16">
			<div className="w-full max-w-sm">
				<div className="mb-8 text-center">
					<div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-emerald-400/10">
						<UserPlus className="size-5 text-emerald-400" />
					</div>
					<h1 className="text-2xl font-bold tracking-tight">Create Account</h1>
					<p className="mt-2 text-sm text-muted-foreground">
						Get access to the marketplace
					</p>
				</div>

				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<label htmlFor="email" className="mb-1.5 block text-sm font-medium">
							Email
						</label>
						<input
							id="email"
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
							className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none transition-colors focus:border-emerald-400/50 focus:ring-1 focus:ring-emerald-400/20"
							placeholder="you@example.com"
						/>
					</div>

					<div>
						<label
							htmlFor="password"
							className="mb-1.5 block text-sm font-medium"
						>
							Password
						</label>
						<input
							id="password"
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
							minLength={6}
							className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none transition-colors focus:border-emerald-400/50 focus:ring-1 focus:ring-emerald-400/20"
							placeholder="••••••••"
						/>
						<p className="mt-1 text-xs text-muted-foreground">
							Minimum 6 characters
						</p>
					</div>

					{error && <p className="text-sm text-red-400">{error}</p>}

					<Button
						type="submit"
						disabled={loading}
						className="w-full bg-emerald-400 font-semibold text-zinc-950 hover:bg-emerald-300"
					>
						{loading ? "Creating account..." : "Create Account"}
					</Button>
				</form>

				<p className="mt-6 text-center text-sm text-muted-foreground">
					Already have an account?{" "}
					<Link
						href="/auth/sign-in"
						className="text-emerald-400 hover:text-emerald-300"
					>
						Sign in
					</Link>
				</p>
			</div>
		</Container>
	);
}
