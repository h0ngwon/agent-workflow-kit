---
name: jira-ticket
description: Draft Korean Jira or GitHub issues from requirements or design notes, define testable acceptance criteria, and split the work into independently verifiable tasks.
---

# Draft an issue

Identify the user, the current problem, the intended outcome, and any agreed contracts. Preserve exact issue keys, field names, and status values. Omit sensitive information. Include only constraints and implementation decisions supported by the source material.

- **Title** — Name the affected feature and the behavior that should change.
- **Overview** — Describe the problem and the expected benefit in one or two sentences.
- **Scope** — List the work to include. Mention exclusions only when they clarify a likely misunderstanding.
- **Acceptance criteria** — Give the starting state, the action, and the observable result for each scenario. Include failure cases and differences between permission levels where relevant.
- **Breakdown** — Split the work by independently testable outcomes. Identify dependencies and the deliverable from each prerequisite. Avoid counting the same effort in both parent and child estimates.

For example, use “Keep search filters when returning to the results list.” A testable criterion would be “Open a result on page two and go back. The list shows the same query and page two.”

Deliver the draft in Korean as ready-to-paste Markdown. Only create an issue when asked. Before creating it, verify the project and issue type and check for similar open issues. Retrieve the new issue to confirm the result.
