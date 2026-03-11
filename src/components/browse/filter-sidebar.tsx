"use client";

import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";
import type {
	CategorySlug,
	Difficulty,
	FilterState,
	PriceRange,
} from "@/types/product";

interface FilterSidebarProps {
	filters: FilterState;
	onFilterChange: (filters: Partial<FilterState>) => void;
}

interface FilterItem<T extends string> {
	value: T;
	label: string;
}

const priceOptions: FilterItem<PriceRange>[] = [
	{ value: "all", label: "All" },
	{ value: "free", label: "Free" },
	{ value: "under-20", label: "Under $20" },
	{ value: "20-50", label: "$20 - $50" },
	{ value: "50-plus", label: "$50+" },
];

const difficultyOptions: FilterItem<Difficulty | "all">[] = [
	{ value: "all", label: "All" },
	{ value: "beginner", label: "Beginner" },
	{ value: "intermediate", label: "Intermediate" },
	{ value: "advanced", label: "Advanced" },
];

function FilterSection<T extends string>({
	label,
	items,
	activeValue,
	onSelect,
}: {
	label: string;
	items: FilterItem<T>[];
	activeValue: T;
	onSelect: (value: T) => void;
}) {
	return (
		<div>
			<p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
				{label}
			</p>
			<div className="flex flex-col gap-0.5">
				{items.map((item) => (
					<button
						key={item.value}
						type="button"
						onClick={() => onSelect(item.value)}
						className={cn(
							"cursor-pointer rounded-md px-2 py-1.5 text-left text-sm transition-colors",
							"hover:bg-white/5",
							activeValue === item.value &&
								"bg-emerald-400/10 text-emerald-400",
						)}
					>
						{item.label}
					</button>
				))}
			</div>
		</div>
	);
}

function FilterSidebar({ filters, onFilterChange }: FilterSidebarProps) {
	const categoryItems: FilterItem<CategorySlug | "all">[] = [
		{ value: "all", label: "All" },
		...categories.map((c) => ({ value: c.slug, label: c.name })),
	];

	return (
		<nav className="flex flex-col gap-8" aria-label="Product filters">
			<FilterSection
				label="Category"
				items={categoryItems}
				activeValue={filters.category}
				onSelect={(value) => onFilterChange({ category: value })}
			/>
			<FilterSection
				label="Price"
				items={priceOptions}
				activeValue={filters.priceRange}
				onSelect={(value) => onFilterChange({ priceRange: value })}
			/>
			<FilterSection
				label="Difficulty"
				items={difficultyOptions}
				activeValue={filters.difficulty}
				onSelect={(value) => onFilterChange({ difficulty: value })}
			/>
		</nav>
	);
}

export { FilterSidebar };
