---
name: project-setup
description: Apply working guidelines to a new or existing repository and document how to run, verify, and collaborate on the project using evidence from the repository.
---

# Set up a project

1. Confirm the working root and inspect changed files. Read the README, CI configuration, lockfiles, and `AGENTS.md` for commands and team conventions. In a multi-app repository, separate shared commands from package-specific ones.
2. Record each command in a table with its working directory, source file, and execution status. Check whether the build skips type checking and whether tests contact live services. Mark a command as successful only after verifying it.
3. Identify both the default branch and the branch developers actually work from. Configure issue tracking, branch starting points, and completion statuses only when explicit evidence supports them.
4. For a discovery request, return the table. For a setup request, update the document the user named or the existing project settings. If neither exists, document the runtime, commands, branches, and issue tracking in `.agents/PROJECT.md`. Call out any conflicts with existing rules.
5. Run the smallest available check that verifies the setup. Report what still needs configuration and why. For setup-only requests, leave external issues and remote repositories unchanged.
