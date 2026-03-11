import { CategoryGrid } from "@/components/home/category-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { FeaturedBundles } from "@/components/home/featured-bundles";
import { Hero } from "@/components/home/hero";
import { ValueProps } from "@/components/home/value-props";

export default function HomePage() {
	return (
		<>
			<Hero />
			<FeaturedBundles />
			<CategoryGrid />
			<ValueProps />
			<CtaBanner />
		</>
	);
}
