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

	return (
		<section className="py-16 md:py-24">
			<Container>
				<div className="mb-10">
					<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
						Browse by Category
					</h2>
				</div>

				{/* Asymmetric bento layout: 2fr/1fr first row, 1fr/2fr second row */}
				<div className="grid grid-cols-1 gap-4 md:grid-cols-[2fr_1fr]">
					{categories.slice(0, 2).map((category, index) => {
						const Icon = iconMap[category.icon];
						return (
							<Link
								key={category.slug}
								href={`/category/${category.slug}`}
								className="group rounded-xl border border-white/10 bg-card p-6 transition-all hover:border-emerald-400/30 active:scale-[0.99]"
								style={{ animationDelay: `${index * 80}ms` }}
							>
								<div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10">
									{Icon && (
										<Icon
											className="size-5 text-emerald-400"
											strokeWidth={1.5}
										/>
									)}
								</div>
								<h3 className="text-lg font-semibold transition-colors group-hover:text-emerald-400">
									{category.name}
								</h3>
								<p className="mt-1 text-sm text-muted-foreground">
									{category.tagline}
								</p>
								<Badge variant="secondary" className="mt-3">
									{category.productCount} product
									{category.productCount !== 1 ? "s" : ""}
								</Badge>
							</Link>
						);
					})}
				</div>

				{/* Second row: asymmetric 1fr/2fr */}
				<div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-[1fr_2fr]">
					{categories.slice(2, 4).map((category, index) => {
						const Icon = iconMap[category.icon];
						return (
							<Link
								key={category.slug}
								href={`/category/${category.slug}`}
								className="group rounded-xl border border-white/10 bg-card p-6 transition-all hover:border-emerald-400/30 active:scale-[0.99]"
								style={{ animationDelay: `${(index + 2) * 80}ms` }}
							>
								<div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10">
									{Icon && (
										<Icon
											className="size-5 text-emerald-400"
											strokeWidth={1.5}
										/>
									)}
								</div>
								<h3 className="text-lg font-semibold transition-colors group-hover:text-emerald-400">
									{category.name}
								</h3>
								<p className="mt-1 text-sm text-muted-foreground">
									{category.tagline}
								</p>
								<Badge variant="secondary" className="mt-3">
									{category.productCount} product
									{category.productCount !== 1 ? "s" : ""}
								</Badge>
							</Link>
						);
					})}
				</div>

				{/* Third row: full width for the last category */}
				{categories.slice(4).map((category) => {
					const Icon = iconMap[category.icon];
					return (
						<Link
							key={category.slug}
							href={`/category/${category.slug}`}
							className="group mt-4 block rounded-xl border border-white/10 bg-card p-6 transition-all hover:border-emerald-400/30 active:scale-[0.99] md:max-w-[50%]"
							style={{ animationDelay: "320ms" }}
						>
							<div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10">
								{Icon && (
									<Icon className="size-5 text-emerald-400" strokeWidth={1.5} />
								)}
							</div>
							<h3 className="text-lg font-semibold transition-colors group-hover:text-emerald-400">
								{category.name}
							</h3>
							<p className="mt-1 text-sm text-muted-foreground">
								{category.tagline}
							</p>
							<Badge variant="secondary" className="mt-3">
								{category.productCount} product
								{category.productCount !== 1 ? "s" : ""}
							</Badge>
						</Link>
					);
				})}
			</Container>
		</section>
	);
}
