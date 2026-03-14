import {
	ArrowRight,
	Building2,
	Cpu,
	FileCode,
	type LucideIcon,
	Plug,
	Workflow,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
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
	const hero = categories[0];
	const HeroIcon = iconMap[hero.icon];
	const rest = categories.slice(1);

	return (
		<section className="py-16 md:py-24">
			<Container>
				<div className="mb-12 flex items-end justify-between">
					<div>
						<h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
							Browse by product type
						</h2>
						<p className="mt-2 max-w-[45ch] text-muted-foreground">
							Use categories when you already know whether you need a full
							company, a focused skill, a config layer, or a tool bundle.
						</p>
					</div>
					<Link
						href="/browse"
						className="hidden items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:flex"
					>
						View all
						<ArrowRight className="size-3.5" />
					</Link>
				</div>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-[1.4fr_1fr]">
					{/* Feature card — Company Templates */}
					<Link
						href={`/category/${hero.slug}`}
						className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-emerald-300 dark:hover:border-emerald-400/30 active:scale-[0.99]"
					>
						<div>
							<div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-400/10">
								{HeroIcon && (
									<HeroIcon
										className="size-6 text-emerald-600 dark:text-emerald-400"
										strokeWidth={1.5}
									/>
								)}
							</div>
							<h3 className="text-xl font-semibold tracking-tight">
								{hero.name}
							</h3>
							<p className="mt-2 max-w-[35ch] text-sm leading-relaxed text-muted-foreground">
								{hero.tagline}
							</p>
						</div>
						<div className="mt-6 flex items-center justify-between">
							<span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
								{hero.productCount} products
							</span>
							<span className="flex h-8 w-8 items-center justify-center rounded-full border border-border transition-colors group-hover:border-emerald-300 group-hover:bg-emerald-50 dark:group-hover:border-emerald-400/30 dark:group-hover:bg-emerald-400/5">
								<ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
							</span>
						</div>
					</Link>

					{/* Right stack */}
					<div className="grid grid-cols-1 gap-4">
						{rest.slice(0, 2).map((category) => {
							const Icon = iconMap[category.icon];
							return (
								<CategoryRow
									key={category.slug}
									slug={category.slug}
									name={category.name}
									tagline={category.tagline}
									count={category.productCount ?? 0}
									Icon={Icon}
								/>
							);
						})}
					</div>
				</div>

				{/* Bottom row */}
				<div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
					{rest.slice(2).map((category) => {
						const Icon = iconMap[category.icon];
						return (
							<CategoryRow
								key={category.slug}
								slug={category.slug}
								name={category.name}
								tagline={category.tagline}
								count={category.productCount ?? 0}
								Icon={Icon}
							/>
						);
					})}
				</div>

				<Link
					href="/browse"
					className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:hidden"
				>
					View all products
					<ArrowRight className="size-3.5" />
				</Link>
			</Container>
		</section>
	);
}

function CategoryRow({
	slug,
	name,
	tagline,
	count,
	Icon,
}: {
	slug: string;
	name: string;
	tagline: string;
	count: number;
	Icon?: LucideIcon;
}) {
	return (
		<Link
			href={`/category/${slug}`}
			className="group flex items-center gap-5 rounded-2xl border border-border bg-card p-6 transition-all hover:border-emerald-300 dark:hover:border-emerald-400/30 active:scale-[0.99]"
		>
			<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-400/10">
				{Icon && (
					<Icon
						className="size-6 text-emerald-600 dark:text-emerald-400"
						strokeWidth={1.5}
					/>
				)}
			</div>
			<div className="min-w-0 flex-1">
				<h3 className="font-semibold tracking-tight">{name}</h3>
				<p className="mt-0.5 text-sm text-muted-foreground">{tagline}</p>
			</div>
			<div className="flex items-center gap-3">
				<span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
					{count}
				</span>
				<ArrowRight className="size-4 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
			</div>
		</Link>
	);
}
