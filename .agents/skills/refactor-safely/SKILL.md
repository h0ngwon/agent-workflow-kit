---
name: refactor-safely
description: Improve unclear names, duplicate logic, complex branches, excessive rendering, or costly computations while preserving existing behavior.
---

# Refactor safely

Follow the repository's refactoring guidelines when available. Identify the specific problem first, such as an ambiguous name, a complicated branch, or a repeated calculation.

1. Define the scope and the inputs, outputs, errors, call order, and call counts to preserve. If coverage is missing, write small tests that capture current behavior before editing.
2. For complex branches, build a table of outcomes for typical inputs and edge cases. Before combining similar paths, compare their permissions, ordering, defaults, and side effects.
3. Make each change for one reason. Propose changes to external contracts separately.
4. For performance work, choose input sizes and repetition counts before measuring. Report time and auxiliary space complexity separately from measured runtime or render counts.
5. Repeat the same checks. Report the behavior preserved, evidence of improvement, unmeasured aspects, and remaining risks. Never change expected values solely to match the new output.
