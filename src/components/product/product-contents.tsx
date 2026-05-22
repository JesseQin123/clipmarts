import { FileCode, FileText, FolderOpen } from "lucide-react";

function getIcon(filename: string) {
	if (filename.endsWith("/"))
		return (
			<FolderOpen className="size-4 text-emerald-600 dark:text-emerald-400" />
		);
	if (filename.endsWith(".md"))
		return <FileText className="size-4 text-muted-foreground" />;
	return <FileCode className="size-4 text-muted-foreground" />;
}

function ProductContents({ contents }: { contents: string[] }) {
	return (
		<div className="mt-10">
			<h2 className="text-xl font-semibold tracking-tight">
				What&apos;s Included
			</h2>
			<ul className="mt-4">
				{contents.map((item) => {
					const depth = item.split("/").length - 1;
					return (
						<li
							key={item}
							className="min-w-0 flex items-center gap-3 border-b border-zinc-100 dark:border-white/5 py-2.5 last:border-0"
							style={{ paddingLeft: `${depth * 20}px` }}
						>
							{getIcon(item)}
							<span className="break-all font-mono text-sm text-zinc-700 dark:text-zinc-300">
								{item}
							</span>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

export { ProductContents };
