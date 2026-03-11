"use client";

import { Check, Copy } from "lucide-react";
import { useCallback, useState } from "react";

function ProductPreview({
	code,
	filename,
}: {
	code: string;
	filename?: string;
}) {
	const [copied, setCopied] = useState(false);

	const handleCopy = useCallback(() => {
		navigator.clipboard.writeText(code);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}, [code]);

	return (
		<div className="mt-10">
			<h2 className="text-xl font-semibold tracking-tight">Preview</h2>
			<div className="mt-4 overflow-hidden rounded-xl border border-zinc-100 dark:border-white/5 bg-zinc-50 dark:bg-zinc-900/50">
				<div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/5 px-4 py-3">
					<span className="font-mono text-xs text-muted-foreground">
						{filename ?? "config.yaml"}
					</span>
					<button
						type="button"
						onClick={handleCopy}
						className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
					>
						{copied ? (
							<Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
						) : (
							<Copy className="size-3.5" />
						)}
						{copied ? "Copied" : "Copy"}
					</button>
				</div>
				<pre className="overflow-x-auto p-4">
					<code className="font-mono text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
						{code}
					</code>
				</pre>
			</div>
		</div>
	);
}

export { ProductPreview };
