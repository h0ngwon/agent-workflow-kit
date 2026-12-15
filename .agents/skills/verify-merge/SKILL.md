---
name: verify-merge
description: Check pull request reviews, required checks, and merge readiness. When requested, merge under the specified conditions and verify linked issue statuses.
---

# Verify a merge

Read the repository's merge rules and the requirements shown on the pull request. If integration tools are unavailable, report only what the supplied reviews and check results establish. Never merge if you cannot verify the current state.

1. Confirm the repository, pull request number, base branch, reviewed head commit, and approval requirements. If the user only requested verification, report the results without merging.
2. Inspect review bodies, unresolved threads, general comments, required checks, and conflicts. Record missing reviews separately from approvals and missing checks separately from passing checks.
3. If any user condition or required check is unmet, stop and explain why. After a fix, verify the updated commit. If the head changes during review, repeat the review before merging.
4. Merge only as authorized. Where supported, specify the reviewed head SHA in the merge request. If the response is ambiguous, check whether the merge succeeded before retrying.
5. Confirm the destination branch and resulting commit. If issue transitions are in scope, transition only linked issues that meet their completion criteria and retrieve them again to verify their status. Report remaining parent issue work and deployment status separately.
