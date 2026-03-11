import Link from "next/link";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
	label: string;
	href?: string;
}

interface BreadcrumbsProps {
	items: BreadcrumbItem[];
	className?: string;
}

function Breadcrumbs({ items, className }: BreadcrumbsProps) {
	return (
		<nav
			aria-label="Breadcrumb"
			className={cn("text-sm text-muted-foreground", className)}
		>
			<ol className="flex items-center gap-1.5">
				{items.map((item, index) => {
					const isLast = index === items.length - 1;

					return (
						<li key={item.label} className="flex items-center gap-1.5">
							{index > 0 && (
								<span className="text-muted-foreground/50" aria-hidden>
									/
								</span>
							)}
							{isLast || !item.href ? (
								<span className="text-foreground">{item.label}</span>
							) : (
								<Link
									href={item.href}
									className="transition-colors hover:text-foreground"
								>
									{item.label}
								</Link>
							)}
						</li>
					);
				})}
			</ol>
		</nav>
	);
}

export { Breadcrumbs, type BreadcrumbItem };
