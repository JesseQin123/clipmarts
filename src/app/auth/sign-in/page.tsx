"use client";

import { LogIn } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export default function SignInPage() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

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
		const { error: authError } = await supabase.auth.signInWithPassword({
			email,
			password,
		});

		if (authError) {
			setError(authError.message);
			setLoading(false);
			return;
		}

		router.push("/browse");
		router.refresh();
	}

	return (
		<Container className="flex min-h-[70vh] items-center justify-center py-16">
			<div className="w-full max-w-sm">
				<div className="mb-8 text-center">
					<div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-emerald-400/10">
						<LogIn className="size-5 text-emerald-400" />
					</div>
					<h1 className="text-2xl font-bold tracking-tight">Sign In</h1>
					<p className="mt-2 text-sm text-muted-foreground">
						Access your purchased products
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
							className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none transition-colors focus:border-emerald-400/50 focus:ring-1 focus:ring-emerald-400/20"
							placeholder="••••••••"
						/>
					</div>

					{error && <p className="text-sm text-red-400">{error}</p>}

					<Button
						type="submit"
						disabled={loading}
						className="w-full bg-emerald-400 font-semibold text-zinc-950 hover:bg-emerald-300"
					>
						{loading ? "Signing in..." : "Sign In"}
					</Button>
				</form>

				<p className="mt-6 text-center text-sm text-muted-foreground">
					Don&apos;t have an account?{" "}
					<Link
						href="/auth/sign-up"
						className="text-emerald-400 hover:text-emerald-300"
					>
						Sign up
					</Link>
				</p>
			</div>
		</Container>
	);
}
