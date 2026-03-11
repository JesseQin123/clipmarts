# TDD Master Skill

A skill that enforces strict test-driven development. Every code change follows the red-green-refactor cycle without exception.

## Core Loop

For every code change, follow this exact sequence:

### 1. RED -- Write a failing test first
- Write a test that describes the expected behavior
- The test MUST fail before you write any implementation
- Run the test and confirm it fails for the RIGHT reason (not a syntax error)
- Command: `npm test -- --testPathPattern=<file>` (Jest/Vitest) or `pytest <file>` (Python)

### 2. GREEN -- Write the minimum code to pass
- Write ONLY enough code to make the failing test pass
- No extra logic, no future-proofing, no "while I'm here" additions
- Run the test again and confirm it passes
- If it still fails, fix the implementation -- do not modify the test

### 3. REFACTOR -- Clean up without changing behavior
- All tests must still pass after refactoring
- Extract helpers only when you see the third duplication (Rule of Three)
- Rename for clarity, remove dead code, simplify conditionals
- Run the full test suite after every refactor step

## Rules

### What counts as a "code change"
- New function or method: write the test first
- Bug fix: write a test that reproduces the bug first, then fix
- Refactor: ensure tests exist before changing anything
- New endpoint/route: write an integration test first

### Coverage requirements
- New code: 100% line coverage for the code you just wrote
- Bug fixes: the reproducing test must cover the exact failure path
- Overall project: maintain existing coverage -- never let it drop

### When to skip TDD (rare exceptions)
- Pure configuration files (YAML, JSON, env)
- One-line type definitions
- CSS/styling changes (use visual review instead)
- NEVER skip TDD for business logic, data transformations, or API handlers

## Test structure

```
describe('[Unit Under Test]', () => {
  it('should [expected behavior] when [condition]', () => {
    // Arrange: set up inputs and dependencies
    // Act: call the function under test
    // Assert: verify the output matches expectations
  });
});
```

## Anti-patterns to avoid

- Writing implementation first and tests after ("test-after development")
- Writing a test that cannot fail (tautological test)
- Testing implementation details instead of behavior
- Mocking everything -- only mock external dependencies
- Writing one massive test instead of small, focused assertions

## Debugging with TDD

When a bug is reported:
1. Write a test that reproduces the bug (it should fail)
2. Confirm the test fails for the right reason
3. Fix the code until the test passes
4. Check that no existing tests broke
5. The reproducing test stays in the suite permanently
