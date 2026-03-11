"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Header() {
	const [mobileOpen, setMobileOpen] = useState(false);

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
						<span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
					</Link>

					<nav className="hidden items-center gap-6 md:flex">
						<Link
							href="/browse"
							className="text-sm text-muted-foreground transition-colors hover:text-foreground"
						>
							Browse
						</Link>
						<Link
							href="/about"
							className="text-sm text-muted-foreground transition-colors hover:text-foreground"
						>
							About
						</Link>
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
