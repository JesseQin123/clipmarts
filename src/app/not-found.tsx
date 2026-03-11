import Link from "next/link";
import { Container } from "@/components/layout/container";

export default function NotFound() {
	return (
		<Container className="flex min-h-[60dvh] flex-col items-center justify-center py-24 text-center">
			<p className="text-8xl font-bold tracking-tighter text-emerald-400/20 md:text-9xl">
				404
			</p>
			<h1 className="mt-6 text-2xl font-bold tracking-tight md:text-3xl">
				Page not found
			</h1>
			<p className="mt-3 max-w-[45ch] text-muted-foreground">
				The page you&apos;re looking for doesn&apos;t exist or has been moved.
			</p>
			<Link
				href="/"
				className="mt-8 inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/80"
			>
				Back to home
			</Link>
		</Container>
	);
}
