---
name: review-changes
description: Review local changes or a pull request against acceptance criteria and report regression risks and gaps in verification with supporting evidence.
---

# Review changes

Use the requested behavior and the repository's contribution guidelines as the review criteria. If there is no specification, establish the baseline from callers and existing tests. Label any inferred requirements.

1. For local work, inspect staged, unstaged, and untracked files. For a pull request, confirm the actual target branch and head commit, then compare the head with the merge base.
2. For each requirement, trace the changed entry point, its callers, the data boundaries, and the observable result. Check removed error handling and other consumers of shared functions.
3. Reproduce changed behavior with the smallest input that demonstrates it. When possible, run the same check on the baseline to identify pre-existing failures.
4. Check whether each review comment still applies to the latest code. Explain justified exceptions with evidence.
5. Rank findings by impact. Include the file and line, reproduction conditions, actual and expected results, and a minimal fix. Turn unverified assumptions into separate questions. If you find no issues, report the scope reviewed and any risks that remain untested.

For review-only requests, do not edit files, post comments, approve the pull request, or merge it.
