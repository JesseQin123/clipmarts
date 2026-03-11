"use client";

import type { SortOption } from "@/types/product";

interface SortSelectProps {
	value: SortOption;
	onChange: (value: SortOption) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
	{ value: "popular", label: "Popular" },
	{ value: "most-downloaded", label: "Most Downloaded" },
	{ value: "price-low", label: "Price: Low to High" },
	{ value: "price-high", label: "Price: High to Low" },
	{ value: "newest", label: "Newest" },
];

function SortSelect({ value, onChange }: SortSelectProps) {
	return (
		<div className="flex items-center gap-2">
			<label
				htmlFor="sort-select"
				className="shrink-0 text-sm text-muted-foreground"
			>
				Sort by
			</label>
			<select
				id="sort-select"
				value={value}
				onChange={(e) => onChange(e.target.value as SortOption)}
				className="h-10 cursor-pointer rounded-lg border border-input bg-transparent px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
			>
				{sortOptions.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
	);
}

export { SortSelect };
