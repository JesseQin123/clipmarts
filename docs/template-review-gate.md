# Template Review Gate

Every launchable template must pass review before merge. The review result
should reference the template slug, Linear issue, harness run IDs, proof
manifest path, and any unresolved findings.

## Severity

P0 blocks merge and release:

- Package cannot be imported or corrupts the target Paperclip workspace.
- A public page claims behavior that is not proven by harness output.
- Secret, credential, private customer data, or raw run artifact is committed.
- Download flow routes a free template through Stripe.

P1 blocks merge until fixed:

- L0 or L1 fails for the template under review.
- Starter project or starter tasks are missing from the markdown package.
- Expected artifacts are not declared or do not map to starter tasks.
- Proof manifest is malformed or stored outside `public/proof/<slug>/`.
- Raw run output is promoted from `.context/runs` without scrubbing.

P2 can merge with an owner and follow-up:

- Copy, layout, or metadata issues that do not create false product claims.
- Missing optional vertical video for a template not selected for social launch.
- Non-blocking warnings from Paperclip import when the imported tree is correct.
- Minor docs gaps that do not affect package use.

## Reviewer Result Format

```markdown
## Template Review
- Template:
- Linear issue:
- Harness runs:
- Proof manifest:
- Result: pass | blocked

## Findings
- P0:
- P1:
- P2:

## Notes
- Claims checked against proof:
- Raw artifacts reviewed:
- Follow-ups:
```

## Required Checklist

- [ ] L0 static validation output attached or linked.
- [ ] L1 Paperclip import smoke output attached or linked.
- [ ] L2 starter task run output attached or linked, or explicitly marked not in scope.
- [ ] L3 proof manifest and Hyperframes video paths attached or linked.
- [ ] L4 website/download QA attached or linked.
- [ ] No unresolved P0/P1 findings.
- [ ] Public proof assets are scrubbed; raw run artifacts remain in `.context/runs`.
- [ ] Page claims match the proven behavior.
