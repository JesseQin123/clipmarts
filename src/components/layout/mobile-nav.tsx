"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MobileNavProps {
	isOpen: boolean;
	onClose: () => void;
}

function MobileNav({ isOpen, onClose }: MobileNavProps) {
	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "";
		}
		return () => {
			document.body.style.overflow = "";
		};
	}, [isOpen]);

	if (!isOpen) return null;

	return (
		<div
			className={cn("fixed inset-0 z-50", "bg-background/95 backdrop-blur-xl")}
		>
			<div className="flex h-16 items-center justify-end px-4 md:px-8">
				<Button
					variant="ghost"
					size="icon"
					onClick={onClose}
					aria-label="Close menu"
				>
					<X className="size-5" />
				</Button>
			</div>

			<nav className="flex flex-col items-center gap-6 pt-16">
				<Link
					href="/browse"
					onClick={onClose}
					className="text-2xl font-medium tracking-tighter text-foreground transition-colors active:scale-[0.98]"
				>
					Marketplace
				</Link>
				<Link
					href="/category/company-templates"
					onClick={onClose}
					className="text-lg font-medium tracking-tighter text-muted-foreground transition-colors hover:text-foreground active:scale-[0.98]"
				>
					Templates
				</Link>
				<Link
					href="/category/agent-skills"
					onClick={onClose}
					className="text-lg font-medium tracking-tighter text-muted-foreground transition-colors hover:text-foreground active:scale-[0.98]"
				>
					Skills
				</Link>
				<Link
					href="/pricing"
					onClick={onClose}
					className="text-2xl font-medium tracking-tighter text-foreground transition-colors active:scale-[0.98]"
				>
					Pricing
				</Link>
				<Link
					href="/about"
					onClick={onClose}
					className="text-2xl font-medium tracking-tighter text-foreground transition-colors active:scale-[0.98]"
				>
					About
				</Link>
			</nav>
		</div>
	);
}

export { MobileNav };
