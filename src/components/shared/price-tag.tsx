import { Badge } from "@/components/ui/badge";

interface PriceTagProps {
	price: number;
}

function PriceTag({ price }: PriceTagProps) {
	if (price === 0) {
		return <Badge variant="secondary">Free</Badge>;
	}

	return <span className="text-sm font-medium text-foreground">${price}</span>;
}

export { PriceTag };
