"use client";

import { useMemo, useState } from "react";
import { FilterSidebar } from "@/components/browse/filter-sidebar";
import { ProductGrid } from "@/components/browse/product-grid";
import { SearchBar } from "@/components/browse/search-bar";
import { SortSelect } from "@/components/browse/sort-select";
import { Container } from "@/components/layout/container";
import { getProducts } from "@/lib/products";
import { filterProducts } from "@/lib/search";
import type { FilterState } from "@/types/product";

const products = getProducts();

const defaultFilters: FilterState = {
	query: "",
	category: "all",
	industry: "all",
	priceRange: "all",
	difficulty: "all",
	sort: "popular",
};

export default function BrowsePage() {
	const [filters, setFilters] = useState<FilterState>(defaultFilters);

	const filteredProducts = useMemo(
		() => filterProducts(products, filters),
		[filters],
	);

	function handleFilterChange(partial: Partial<FilterState>) {
		setFilters((prev) => ({ ...prev, ...partial }));
	}

	return (
		<Container className="py-12 md:py-16">
			<h1 className="text-3xl font-bold tracking-tighter md:text-4xl">
				Browse Marketplace
			</h1>
			<p className="mt-2 text-muted-foreground">
				Curated AI agent products, ready to deploy
			</p>

			<div className="mt-8 flex flex-col gap-4 sm:flex-row">
				<div className="flex-1">
					<SearchBar
						value={filters.query}
						onChange={(query) => handleFilterChange({ query })}
					/>
				</div>
				<SortSelect
					value={filters.sort}
					onChange={(sort) => handleFilterChange({ sort })}
				/>
			</div>

			<div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
				<aside className="hidden lg:block">
					<FilterSidebar
						filters={filters}
						onFilterChange={handleFilterChange}
					/>
				</aside>

				<div>
					<p className="mb-4 text-sm text-muted-foreground">
						{filteredProducts.length}{" "}
						{filteredProducts.length === 1 ? "product" : "products"}
					</p>
					<ProductGrid products={filteredProducts} />
				</div>
			</div>
		</Container>
	);
}
