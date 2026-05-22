# One Person Company

A pilot Paperclip company template for solo founders who want one coordinated AI
operating company instead of a folder of disconnected prompts.

The package creates a small company around a CEO / Operator and five specialist
agents:

- Growth Strategist
- Revenue Operator
- Content Producer
- Ops Manager
- Automation Engineer

The first starter project is the Clipmarts relaunch demo. It asks the company to
turn a real product goal into positioning, a revenue pod plan, content/video
briefing, and reviewable launch artifacts.

## Package Contract

This template is markdown-first:

- `paperclip/COMPANY.md`
- `paperclip/agents/<agent>/AGENTS.md`
- `paperclip/.paperclip.yaml`
- `paperclip/projects/opc-launch/PROJECT.md`
- `paperclip/tasks/<task>/TASK.md`
- `demo/input.md`
- `harness.yaml`

`paperclip.manifest.json` may exist for older importer compatibility, but the
harness and markdown package are the source of truth.

## Harness Status

This is the first harness pilot, not a full catalog migration. It is expected to
pass L0 static validation first, then produce L1/L2 run evidence before the
website claims runtime behavior.
