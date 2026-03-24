"use client";

import type { User as SupabaseUser } from "@supabase/supabase-js";
import { LayoutDashboard, LogIn, LogOut, Menu, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

function Header() {
	const router = useRouter();
	const [mobileOpen, setMobileOpen] = useState(false);
	const [user, setUser] = useState<SupabaseUser | null>(null);

	useEffect(() => {
		const supabase = createClient();
		if (!supabase) return;

		supabase.auth.getUser().then(({ data }) => {
			setUser(data.user);
		});

		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((_event, session) => {
			setUser(session?.user ?? null);
		});

		return () => subscription.unsubscribe();
	}, []);

	async function handleSignOut() {
		const supabase = createClient();
		if (!supabase) return;
		await supabase.auth.signOut();
		router.refresh();
	}

	return (
		<>
			<header
				className={cn(
					"sticky top-0 z-40",
					"border-b border-border bg-background/80 backdrop-blur-xl",
				)}
			>
				<Container className="flex h-16 items-center justify-between">
					<Link
						href="/"
						className="font-mono text-lg font-bold tracking-tighter transition-colors hover:text-foreground"
					>
						ClipMarts
						<span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
					</Link>

					<nav className="hidden items-center gap-1 md:flex">
						<Link
							href="/browse"
							className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-white/5"
						>
							Marketplace
						</Link>
						<Link
							href="/category/company-templates"
							className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-white/5"
						>
							Templates
						</Link>
						<Link
							href="/category/agent-skills"
							className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-white/5"
						>
							Skills
						</Link>
						<Link
							href="/pricing"
							className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-white/5"
						>
							Pricing
						</Link>
						<Link
							href="/getting-started"
							className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-white/5"
						>
							Docs
						</Link>
						<Link
							href="/about"
							className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-zinc-100 hover:text-foreground dark:hover:bg-white/5"
						>
							About
						</Link>

						<div className="ml-2 h-4 w-px bg-border" />

						{user ? (
							<div className="flex items-center gap-3">
								<span className="flex items-center gap-1.5 text-sm text-muted-foreground">
									<User className="size-3.5" />
									{user.email?.split("@")[0]}
								</span>
								<Link href="/dashboard">
									<Button
										variant="ghost"
										size="sm"
										className="gap-1.5 text-muted-foreground hover:text-foreground"
									>
										<LayoutDashboard className="size-3.5" />
										Dashboard
									</Button>
								</Link>
								<Button
									variant="ghost"
									size="sm"
									onClick={handleSignOut}
									className="gap-1.5 text-muted-foreground hover:text-foreground"
								>
									<LogOut className="size-3.5" />
									Sign out
								</Button>
							</div>
						) : (
							<Link href="/auth/sign-in">
								<Button
									variant="ghost"
									size="sm"
									className="gap-1.5 text-muted-foreground hover:text-foreground"
								>
									<LogIn className="size-3.5" />
									Sign in
								</Button>
							</Link>
						)}

						<ThemeToggle />
					</nav>

					<Button
						variant="ghost"
						size="icon"
						className="md:hidden"
						onClick={() => setMobileOpen(true)}
						aria-label="Open menu"
					>
						<Menu className="size-5" />
					</Button>
				</Container>
			</header>

			<MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
		</>
	);
}

export { Header };
