# Template Harness Foundation

Clipmarts treats every Paperclip company template as a package that can be
validated, imported, proven, recorded, and displayed. The Paperclip package is
markdown-first; `paperclip.manifest.json` is tolerated for older CLI
compatibility but is not the source of truth.

## Harness Contract

Each launchable company template owns a `harness.yaml` next to the product
source:

```yaml
schemaVersion: 1
slug: one-person-company
linearIssue: SUC-76
paperclipPackage: products/company-templates/one-person-company/paperclip
websitePath: /product/one-person-company

demo:
  title: Relaunch Clipmarts with a one-person company
  input: demo/input.md
  starterProject: projects/opc-launch/PROJECT.md
  starterTasks:
    - path: tasks/positioning-brief/TASK.md
      title: Positioning brief
      expectedArtifacts:
        - positioning-brief

expectedArtifacts:
  - slug: positioning-brief
    type: markdown
    required: true
    description: Target-user and positioning brief.

proof:
  manifest: public/proof/one-person-company/proof-manifest.json
  rawRunDirectory: .context/runs/one-person-company

video:
  tool: hyperframes
  landscape: public/proof/one-person-company/video-landscape.mp4
  vertical: public/proof/one-person-company/video-vertical.mp4
```

Required package files live under `paperclipPackage`:

- `COMPANY.md`
- `agents/<agent-slug>/AGENTS.md`
- `.paperclip.yaml`
- `projects/<project-slug>/PROJECT.md`
- `tasks/<task-slug>/TASK.md`

Required product-level demo files:

- `demo/input.md`
- `demo/expected-artifacts.md`
- `harness.yaml`

## L0 Static Validation

Run one template:

```sh
bun run harness:l0 -- --slug one-person-company
```

Run all harness-enabled templates:

```sh
bun run harness:l0 -- --all
```

Run all company template directories and fail templates that do not have a
`harness.yaml` yet:

```sh
bun run harness:l0 -- --all --strict-all
```

L0 checks the harness contract, markdown package files, starter project/tasks,
expected artifacts, public proof manifest path, Hyperframes video paths, and
obvious secret-like values in committed template material.

## L1 Paperclip Import Smoke

L1 writes raw results under `.context/runs/<slug>/<timestamp>/`. Raw logs stay
there until reviewed. Only scrubbed proof can be promoted to
`public/proof/<slug>/`.

Dry-run the runner:

```sh
bun run harness:l1 -- --slug one-person-company --dry-run
```

Run against a local Paperclip command:

```sh
PAPERCLIP_CMD=paperclip bun run harness:l1 -- --slug one-person-company
```

Run with an explicit shell command template:

```sh
PAPERCLIP_IMPORT_COMMAND='paperclip import {package} --json' \
  bun run harness:l1 -- --slug one-person-company
```

Supported template tokens are `{package}`, `{packageRoot}`, `{slug}`, and
`{runDir}`. The runner expects structured JSON on stdout so it can verify that
the company, starter project, and starter tasks were imported.

## Proof Manifest

`public/proof/<slug>/proof-manifest.json` is the scrubbed website-facing record.
It includes:

- `runId`
- `templateSlug`
- `status`
- `verificationLevels`
- `input`
- `tasksRun`
- `artifacts`
- `screenshots`
- `hyperframesVideoPaths`
- `reviewerNotes`

The page may only claim behavior covered by the manifest's recorded verification
levels.

## Free Template Download Mode

`NEXT_PUBLIC_FREE_TEMPLATE_DOWNLOAD_MODE` defaults to enabled. In this mode all
`company-templates` are displayed as free products and use
`/api/download/free`, not Stripe checkout. The free download flow records email,
product slug, and optional UTM fields when Supabase is configured; payment
state and Stripe session IDs are not created.
