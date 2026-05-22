import {
	CheckCircle2,
	ClipboardCheck,
	FileText,
	GitPullRequest,
	PlaySquare,
	ShieldCheck,
} from "lucide-react";
import { FREE_TEMPLATE_TRACKING_BOUNDARY } from "@/lib/free-template-mode";
import type { TemplateDetailModel } from "@/lib/template-harness";
import { Badge } from "@/components/ui/badge";

interface TemplateHarnessDetailsProps {
	detail: TemplateDetailModel;
}

function SectionHeader({
	icon: Icon,
	title,
}: {
	icon: typeof FileText;
	title: string;
}) {
	return (
		<div className="flex items-center gap-2">
			<Icon className="size-5 text-emerald-600 dark:text-emerald-400" />
			<h2 className="text-xl font-semibold tracking-tight">{title}</h2>
		</div>
	);
}

function DotList({ items }: { items: string[] }) {
	return (
		<ul className="mt-3 space-y-2 text-sm text-muted-foreground">
			{items.map((item) => (
				<li key={item} className="flex gap-2">
					<CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
					<span>{item}</span>
				</li>
			))}
		</ul>
	);
}

function TemplateHarnessDetails({ detail }: TemplateHarnessDetailsProps) {
	const { harness, paperclip, proof } = detail;
	const proofLevels = proof?.verificationLevels ?? [];
	const proofStatus = proof
		? `${proof.status} (${proofLevels.join(", ") || "no levels recorded"})`
		: "No public proof manifest yet";

	return (
		<section className="mt-10 space-y-10">
			<div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-400/20 dark:bg-emerald-400/10">
				<div className="flex flex-wrap items-center gap-2">
					<Badge className="border-emerald-200 bg-white text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
						Harness pilot
					</Badge>
					<Badge variant="secondary">{harness.linearIssue}</Badge>
					<Badge variant="secondary">{proofStatus}</Badge>
				</div>
				<p className="mt-3 max-w-[72ch] text-sm leading-relaxed text-muted-foreground">
					This page uses the Clipmarts harness contract for its template
					claims. Current public proof only covers the recorded harness levels;
					L1/L2 run claims stay pending until a disposable Paperclip run is
					captured and promoted.
				</p>
			</div>

			<div>
				<SectionHeader icon={FileText} title="Input" />
				<div className="mt-4 rounded-lg border border-zinc-200 p-5 dark:border-white/10">
					<p className="font-medium">{harness.demo.title}</p>
					<p className="mt-2 text-sm text-muted-foreground">
						Demo input: <code>{detail.paths.demoInput}</code>
					</p>
					{proof?.input.summary && (
						<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
							{proof.input.summary}
						</p>
					)}
				</div>
			</div>

			<div>
				<SectionHeader icon={ShieldCheck} title="Imported Paperclip Company" />
				<div className="mt-4 rounded-lg border border-zinc-200 p-5 dark:border-white/10">
					<div className="flex flex-wrap items-center gap-2">
						<h3 className="font-semibold">{paperclip.companyName}</h3>
						<Badge variant="secondary">{paperclip.companySlug}</Badge>
					</div>
					<div className="mt-4 grid gap-3 sm:grid-cols-2">
						{paperclip.agents.map((agent) => (
							<div
								key={agent.slug}
								className="rounded-md border border-zinc-100 p-3 dark:border-white/10"
							>
								<p className="text-sm font-medium">{agent.title}</p>
								<p className="mt-1 text-xs text-muted-foreground">
									{agent.slug}
									{agent.reportsTo ? ` -> ${agent.reportsTo}` : " -> board"}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>

			<div>
				<SectionHeader icon={ClipboardCheck} title="Starter Tasks" />
				<div className="mt-4 space-y-3">
					{harness.demo.starterTasks.map((task) => (
						<div
							key={task.path}
							className="rounded-lg border border-zinc-200 p-5 dark:border-white/10"
						>
							<div className="flex flex-wrap items-center justify-between gap-2">
								<p className="font-medium">{task.title ?? task.path}</p>
								<Badge variant="secondary">{task.path}</Badge>
							</div>
							<DotList
								items={task.expectedArtifacts.map(
									(artifact) => `Expected artifact: ${artifact}`,
								)}
							/>
						</div>
					))}
				</div>
			</div>

			<div>
				<SectionHeader icon={GitPullRequest} title="Expected Outputs" />
				<div className="mt-4 grid gap-3 sm:grid-cols-2">
					{harness.expectedArtifacts.map((artifact) => (
						<div
							key={artifact.slug}
							className="rounded-lg border border-zinc-200 p-5 dark:border-white/10"
						>
							<div className="flex flex-wrap items-center gap-2">
								<p className="font-medium">{artifact.slug}</p>
								<Badge variant="secondary">{artifact.type}</Badge>
								{artifact.required && <Badge variant="secondary">Required</Badge>}
							</div>
							{artifact.description && (
								<p className="mt-2 text-sm text-muted-foreground">
									{artifact.description}
								</p>
							)}
						</div>
					))}
				</div>
			</div>

			<div>
				<SectionHeader icon={PlaySquare} title="Proof And Video" />
				<div className="mt-4 rounded-lg border border-zinc-200 p-5 dark:border-white/10">
					<div className="flex flex-wrap gap-2">
						<Badge variant="secondary">
							Manifest: {harness.proof.manifest}
						</Badge>
						<Badge variant="secondary">
							Raw runs: {harness.proof.rawRunDirectory}
						</Badge>
					</div>
					<DotList
						items={[
							`Landscape video path: ${harness.video.landscape}`,
							`Vertical video path: ${harness.video.vertical ?? "not selected"}`,
							`Storyboard: ${harness.video.storyboard ?? "pending"}`,
						]}
					/>
					{proof?.reviewerNotes.length ? (
						<div className="mt-4 border-t border-zinc-100 pt-4 dark:border-white/10">
							<p className="text-sm font-medium">Reviewer notes</p>
							<DotList items={proof.reviewerNotes} />
						</div>
					) : null}
				</div>
			</div>

			<div className="rounded-lg border border-zinc-200 p-5 dark:border-white/10">
				<h2 className="text-xl font-semibold tracking-tight">Download CTA</h2>
				<p className="mt-3 text-sm leading-relaxed text-muted-foreground">
					The relaunch branch serves company templates through the free download
					flow. {FREE_TEMPLATE_TRACKING_BOUNDARY}
				</p>
			</div>
		</section>
	);
}

export { TemplateHarnessDetails };
