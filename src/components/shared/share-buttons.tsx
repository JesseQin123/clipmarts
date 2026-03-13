"use client";

import { Check, Link, Linkedin, Share2, Twitter } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

interface ShareButtonsProps {
	url: string;
	title: string;
	text?: string;
}

export function ShareButtons({ url, title, text }: ShareButtonsProps) {
	const [copied, setCopied] = useState(false);
	const [canNativeShare, setCanNativeShare] = useState(false);

	const shareText = text ?? title;

	useEffect(() => {
		setCanNativeShare(typeof navigator !== "undefined" && "share" in navigator);
	}, []);

	const handleNativeShare = useCallback(async () => {
		try {
			await navigator.share({ title, text: shareText, url });
		} catch {
			// User cancelled or API unavailable — ignore
		}
	}, [title, shareText, url]);

	const handleCopyLink = useCallback(async () => {
		await navigator.clipboard.writeText(url);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	}, [url]);

	const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
	const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

	return (
		<div className="flex items-center gap-2">
			{canNativeShare && (
				<button
					type="button"
					onClick={handleNativeShare}
					className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
					title="Share"
				>
					<Share2 className="h-4 w-4" />
				</button>
			)}
			<a
				href={twitterUrl}
				target="_blank"
				rel="noopener noreferrer"
				className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
				title="Share on X"
			>
				<Twitter className="h-4 w-4" />
			</a>
			<a
				href={linkedinUrl}
				target="_blank"
				rel="noopener noreferrer"
				className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
				title="Share on LinkedIn"
			>
				<Linkedin className="h-4 w-4" />
			</a>
			<button
				type="button"
				onClick={handleCopyLink}
				className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
				title="Copy link"
			>
				{copied ? (
					<Check className="h-4 w-4 text-emerald-400" />
				) : (
					<Link className="h-4 w-4" />
				)}
			</button>
		</div>
	);
}
