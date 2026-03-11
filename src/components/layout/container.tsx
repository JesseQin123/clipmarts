import { cn } from "@/lib/utils";

function Container({
	className,
	children,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("mx-auto max-w-[1400px] px-4 md:px-8", className)}
			{...props}
		>
			{children}
		</div>
	);
}

export { Container };
