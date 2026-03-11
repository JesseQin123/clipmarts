"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
	value: string;
	onChange: (value: string) => void;
}

function SearchBar({ value, onChange }: SearchBarProps) {
	return (
		<div className="relative">
			<Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
			<Input
				type="text"
				placeholder="Search skills, templates, bundles..."
				value={value}
				onChange={(e) => onChange(e.target.value)}
				className="h-10 pl-10"
			/>
		</div>
	);
}

export { SearchBar };
