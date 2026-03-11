import {
	Building2,
	Cpu,
	FileCode,
	type LucideIcon,
	Plug,
	Workflow,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { getCategoriesWithCounts } from "@/lib/products";

const iconMap: Record<string, LucideIcon> = {
	Building2,
	Cpu,
	FileCode,
	Plug,
	Workflow,
};

export function CategoryGrid() {
	const categories = getCategoriesWithCounts();
	const topRow = categories.slice(0, 2);
	const bottomRow = categories.slice(2, 5);

	return (
		<section className="py-24 md:py-32">
			<Container>
				<div className="mb-10">
					<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
						Browse by Category
					</h2>
				</div>

				{/* First row: 2 cards, asymmetric */}
				<div className="grid grid-cols-1 gap-4 md:grid-cols-[2fr_1fr]">
					{topRow.map((category, index) => {
						const Icon = iconMap[category.icon];
						return (
							<Link
								key={category.slug}
								href={`/category/${category.slug}`}
								className="group rounded-xl border border-white/5 bg-card p-6 transition-colors hover:border-emerald-400/20"
								style={{ animationDelay: `${index * 80}ms` }}
							>
								<div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10">
									{Icon && <Icon className="size-5 text-emerald-400" />}
								</div>
								<h3 className="text-lg font-semibold text-foreground group-hover:text-emerald-400 transition-colors">
									{category.name}
								</h3>
								<p className="mt-1 text-sm text-muted-foreground">
									{category.tagline}
								</p>
								<Badge variant="secondary" className="mt-4">
									{category.productCount} product
									{category.productCount !== 1 ? "s" : ""}
								</Badge>
							</Link>
						);
					})}
				</div>

				{/* Second row: 3 cards */}
				<div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
					{bottomRow.map((category, index) => {
						const Icon = iconMap[category.icon];
						return (
							<Link
								key={category.slug}
								href={`/category/${category.slug}`}
								className="group rounded-xl border border-white/5 bg-card p-6 transition-colors hover:border-emerald-400/20"
								style={{ animationDelay: `${(index + 2) * 80}ms` }}
							>
								<div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10">
									{Icon && <Icon className="size-5 text-emerald-400" />}
								</div>
								<h3 className="text-lg font-semibold text-foreground group-hover:text-emerald-400 transition-colors">
									{category.name}
								</h3>
								<p className="mt-1 text-sm text-muted-foreground">
									{category.tagline}
								</p>
								<Badge variant="secondary" className="mt-4">
									{category.productCount} product
									{category.productCount !== 1 ? "s" : ""}
								</Badge>
							</Link>
						);
					})}
				</div>
			</Container>
		</section>
	);
}
