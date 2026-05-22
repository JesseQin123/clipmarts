import { Clock, Signal, Users, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/types/product";

const difficultyLabel: Record<string, string> = {
	beginner: "Beginner",
	intermediate: "Intermediate",
	advanced: "Advanced",
};

function ProductMeta({ product }: { product: Product }) {
	return (
		<div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
			{product.agentCount != null && (
				<div className="min-w-0 rounded-lg border border-zinc-100 dark:border-white/5 bg-card p-4">
					<div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
						<Users className="size-3.5" />
						Agents
					</div>
					<p className="mt-1 text-lg font-semibold">{product.agentCount}</p>
				</div>
			)}

			<div className="min-w-0 rounded-lg border border-zinc-100 dark:border-white/5 bg-card p-4">
				<div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
					<Clock className="size-3.5" />
					Setup Time
				</div>
				<p className="mt-1 text-lg font-semibold">{product.setupTime}</p>
			</div>

			<div className="min-w-0 rounded-lg border border-zinc-100 dark:border-white/5 bg-card p-4">
				<div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
					<Signal className="size-3.5" />
					Difficulty
				</div>
				<p className="mt-1 text-lg font-semibold">
					{difficultyLabel[product.difficulty] ?? product.difficulty}
				</p>
			</div>

			<div className="min-w-0 rounded-lg border border-zinc-100 dark:border-white/5 bg-card p-4">
				<div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
					<Wrench className="size-3.5" />
					Works With
				</div>
				<div className="mt-2 flex flex-wrap gap-1.5">
					{product.compatibility.map((c) => (
						<Badge key={c} variant="secondary" className="text-xs">
							{c}
						</Badge>
					))}
				</div>
			</div>
		</div>
	);
}

export { ProductMeta };
