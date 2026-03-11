import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";

const yamlLines: {
	text: string;
	type: "key" | "value" | "comment" | "blank";
}[] = [
	{ text: "name", type: "key" },
	{ text: ": content-marketing-agency", type: "value" },
	{ text: "version", type: "key" },
	{ text: ': "1.0"', type: "value" },
	{ text: "", type: "blank" },
	{ text: "agents", type: "key" },
	{ text: ":", type: "value" },
	{ text: "  - id", type: "key" },
	{ text: ": content-strategist", type: "value" },
	{ text: "    role", type: "key" },
	{ text: ": Plan editorial calendar", type: "value" },
	{ text: "    skills", type: "key" },
	{ text: ": [keyword-research]", type: "value" },
	{ text: "", type: "blank" },
	{ text: "  - id", type: "key" },
	{ text: ": seo-researcher", type: "value" },
	{ text: "    role", type: "key" },
	{ text: ": Identify keyword gaps", type: "value" },
	{ text: "    upstream", type: "key" },
	{ text: ": [content-strategist]", type: "value" },
	{ text: "", type: "blank" },
	{ text: "  - id", type: "key" },
	{ text: ": long-form-writer", type: "value" },
	{ text: "    role", type: "key" },
	{ text: ": Produce articles from briefs", type: "value" },
	{ text: "    upstream", type: "key" },
	{ text: ": [seo-researcher]", type: "value" },
];

function YamlPreview() {
	const codeContent: React.ReactNode[] = [];
	let i = 0;

	while (i < yamlLines.length) {
		const line = yamlLines[i];

		if (line.type === "blank") {
			codeContent.push("\n");
			i++;
			continue;
		}

		if (
			line.type === "key" &&
			i + 1 < yamlLines.length &&
			yamlLines[i + 1].type === "value"
		) {
			codeContent.push(
				<span key={i}>
					<span className="text-emerald-400">{line.text}</span>
					<span className="text-zinc-300">{yamlLines[i + 1].text}</span>
					{"\n"}
				</span>,
			);
			i += 2;
			continue;
		}

		codeContent.push(
			<span key={i} className="text-zinc-400">
				{line.text}
				{"\n"}
			</span>,
		);
		i++;
	}

	return (
		<div className="rounded-2xl border border-white/5 bg-zinc-900/50 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
			<div className="mb-4 flex items-center gap-3">
				<div className="flex gap-1.5">
					<span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
					<span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
					<span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
				</div>
				<span className="font-mono text-xs text-muted-foreground">
					company.yaml
				</span>
			</div>
			<pre className="overflow-x-auto font-mono text-sm leading-relaxed text-zinc-400">
				<code>{codeContent}</code>
			</pre>
		</div>
	);
}

const stats: { value: string; label: string }[] = [
	{ value: "18+", label: "Products" },
	{ value: "5", label: "Categories" },
	{ value: "<5 min", label: "Avg Setup" },
];

export function Hero() {
	return (
		<section className="flex min-h-[100dvh] items-center py-24 md:py-32">
			<Container>
				<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
					{/* Left side */}
					<div>
						<Badge variant="secondary">18+ Products / Ready to Deploy</Badge>

						<h1 className="mt-6 text-4xl font-bold leading-none tracking-tighter md:text-5xl lg:text-6xl">
							The AI Agent Marketplace{" "}
							<span className="text-muted-foreground">
								They Haven&apos;t Built Yet
							</span>
						</h1>

						<p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-muted-foreground">
							Curated company templates, agent skills, and workflow recipes for
							the AI agent era. Install in minutes, not hours.
						</p>

						<div className="mt-8 flex gap-4">
							<Link
								href="/browse"
								className="inline-flex items-center justify-center rounded-lg bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 active:scale-[0.98]"
							>
								Browse Marketplace
							</Link>
							<Link
								href="/category/company-templates"
								className="inline-flex items-center justify-center rounded-lg border border-white/10 px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-white/5 active:scale-[0.98]"
							>
								View Templates
							</Link>
						</div>

						<div className="mt-10 flex gap-8">
							{stats.map((stat) => (
								<div key={stat.label}>
									<div className="text-2xl font-bold text-foreground">
										{stat.value}
									</div>
									<div className="text-xs uppercase tracking-wider text-muted-foreground">
										{stat.label}
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Right side */}
					<div className="hidden lg:block">
						<YamlPreview />
					</div>
				</div>
			</Container>
		</section>
	);
}
