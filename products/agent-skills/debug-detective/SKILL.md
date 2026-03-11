# Debug Detective Skill

A systematic debugging methodology. No more random print statements -- every debugging session follows a structured investigation protocol.

## Investigation Protocol

When a bug is reported, follow these steps IN ORDER. Do not skip ahead.

### 1. Reproduce

- Get the exact error message and full stack trace
- Find the minimal input that triggers the bug
- Confirm you can reproduce it consistently
- Document: "I can reproduce this with: [exact steps]"
- If you cannot reproduce it, collect more information before proceeding

### 2. Gather Evidence

- Read the stack trace bottom-to-top (most recent call last)
- Check `git log --oneline -20` for recent changes in the affected area
- Check `git blame` on the failing line -- when was it last changed?
- Search for related error reports: `grep -r "ErrorMessage" .`
- Check logs for the time window around the failure

### 3. Hypothesize

- List exactly 3 possible root causes, ranked by likelihood
- For each hypothesis, state:
  - What evidence supports it
  - What evidence would rule it out
  - How to test it
- Pick the most likely hypothesis first

### 4. Isolate (Binary Search)

- Narrow the problem to the smallest possible scope
- Is the bug in input validation, business logic, or output formatting?
- Comment out code blocks to isolate the failing section
- Use `git bisect` if the bug is a regression:
  ```bash
  git bisect start
  git bisect bad HEAD
  git bisect good <last-known-good-commit>
  ```
- Check boundaries: does the bug appear with empty input? Null? Max values?

### 5. Verify Root Cause

- Before writing any fix, confirm the root cause with evidence
- State: "The bug is caused by [X] because [evidence]"
- Ensure your explanation accounts for ALL symptoms, not just some
- If the evidence does not fully support your hypothesis, go back to step 3

### 6. Fix

- Write a test that reproduces the bug (it should fail)
- Write the minimal fix that makes the test pass
- Run the full test suite -- ensure no regressions
- Check edge cases around your fix

### 7. Post-Mortem (30 seconds)

- What made this bug possible? (missing test, unclear API, bad assumption)
- What would prevent similar bugs? (add a test, improve types, add validation)
- Document it: one sentence in the commit message explaining the root cause

## Common Bug Patterns

| Pattern | Symptoms | First Check |
|---------|----------|-------------|
| Null/undefined | TypeError, "cannot read property" | Input validation, optional chaining |
| Off-by-one | Wrong count, missing last item | Loop boundaries, array indexing |
| Race condition | Intermittent failure, works on retry | Async ordering, shared state |
| Stale state | Old data displayed, cache issues | Cache invalidation, re-render triggers |
| Type coercion | Silent wrong results | `===` vs `==`, parseInt behavior |
| Encoding | Garbled text, wrong characters | UTF-8 handling, URL encoding |

## What NOT to Do

- Do not add `console.log` everywhere and hope the answer appears
- Do not change multiple things at once -- isolate one variable at a time
- Do not assume the bug is in the code you just wrote -- check dependencies too
- Do not fix the symptom without understanding the cause
- Do not spend more than 30 minutes without stepping back to re-assess
