import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { AnimatedTimeline } from "@/components/getting-started/animated-timeline";
import { CategoryTerminal } from "@/components/getting-started/category-terminal";
import { PrerequisitesCheck } from "@/components/getting-started/prerequisites-check";
import { TipCards } from "@/components/getting-started/tip-cards";

export const metadata: Metadata = {
	title: "Getting Started — Import ClipMarts Products into Paperclip",
	description:
		"Step-by-step guide to download, extract, and import ClipMarts company templates, agent skills, and more into Paperclip with one command.",
	alternates: {
		canonical: "https://clipmarts.com/getting-started",
	},
};

export default function GettingStartedPage() {
	return (
		<Container className="py-16 md:py-24">
			<div className="mx-auto max-w-3xl">
				<h1 className="text-3xl font-bold tracking-tight md:text-4xl">
					Getting Started
				</h1>
				<p className="mt-4 text-lg text-muted-foreground">
					Every ClipMarts product is one command away from running in Paperclip.
					Download, extract, import — done.
				</p>

				<div className="mt-10">
					<PrerequisitesCheck />
				</div>

				<div className="mt-12">
					<h2 className="mb-6 text-xl font-semibold tracking-tight">
						Quick Start
					</h2>
					<AnimatedTimeline />
				</div>

				<div className="mt-16">
					<h2 className="mb-4 text-xl font-semibold tracking-tight">
						Import by Product Category
					</h2>
					<p className="mb-6 text-sm text-muted-foreground">
						Switch tabs to see the import command for each product type.
					</p>
					<CategoryTerminal />
				</div>

				<div className="mt-16">
					<h2 className="mb-4 text-xl font-semibold tracking-tight">Tips</h2>
					<TipCards />
				</div>

				<div className="mt-16 text-center">
					<Link
						href="/browse"
						className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300"
					>
						Browse Products
						<ArrowRight className="size-4" />
					</Link>
				</div>
			</div>
		</Container>
	);
}
