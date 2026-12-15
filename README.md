# Agent Workflow Kit

Agent Workflow Kit gives coding agents a reusable [AGENTS.md](AGENTS.md), task guides, and five standalone skills for project setup, issue drafting, code review, refactoring, and merge checks.

Keep shared review and refactoring practices in the [workflow guides](docs/agents/README.md). Record project-specific details such as test commands and pull request targets in [`.agents/PROJECT.md`](.agents/PROJECT.md). The five skills have English instructions. The shared guides, configuration templates, and CLI messages are in Korean.

## Install

Run this command from your project root with Node.js 20 or later, npx, and Git.

```sh
npx github:h0ngwon/agent-workflow-kit init
```

The installer adds only missing files. Use `init --dry-run` to preview the changes or `init ../my-project` to install into another directory.

Keep the `github:h0ngwon/` prefix. A different package on npm uses the same name.

```text
AGENTS.md          Shared instructions for starting a task
.agents/
  PROJECT.md       Commands, branches, and issue tracking
  DESIGN.md        UI guidelines
  skills/          Five built-in skills
docs/agents/       Guides for coding, reviews, testing, and pull requests
```

The installer preserves your existing `AGENTS.md`. If you already have one, add this line so agents can find the new guides.

```md
Before starting work, read the relevant sections of the [project settings](.agents/PROJECT.md) and [workflow guides](docs/agents/README.md).
```

<details>
<summary>Local and manual installation</summary>

Once you have a local copy, you can install the default files and list skills offline. The kit has no runtime package dependencies.

```sh
git clone https://github.com/h0ngwon/agent-workflow-kit.git ../agent-workflow-kit
node ../agent-workflow-kit/cli.mjs init --dry-run
node ../agent-workflow-kit/cli.mjs init
```

If Git is unavailable, extract the [ZIP](https://github.com/h0ngwon/agent-workflow-kit/archive/refs/heads/main.zip) and run `cli.mjs` from the extracted directory against your project. To install without Node.js, copy `AGENTS.md`, the hidden `.agents/` directory, and `docs/agents/` into the layout above. Compare existing files before copying.

</details>

## Built-in skills

After installation, open a new agent session in the project root and try `$project-setup`.

```text
$project-setup Find the test commands CI actually runs and record them in .agents/PROJECT.md.
```

| Skill | When to use it |
| --- | --- |
| [project-setup](.agents/skills/project-setup/SKILL.md) | Document project settings using the README, CI configuration, and lockfiles. |
| [jira-ticket](.agents/skills/jira-ticket/SKILL.md) | Turn notes into a Korean draft for Jira or GitHub Issues with testable acceptance criteria. |
| [review-changes](.agents/skills/review-changes/SKILL.md) | Find regression risks and missing tests in local changes or a pull request. |
| [refactor-safely](.agents/skills/refactor-safely/SKILL.md) | Compare behavior and time and space complexity before and after [refactoring](docs/agents/refactoring.md). |
| [verify-merge](.agents/skills/verify-merge/SKILL.md) | Check reviews, CI results, merge readiness, and linked issue statuses. |

If your team tracks issues, use `PROJECT.md` to document [status transitions at the start of work, after opening a PR, and after merging](docs/agents/branch-workflow.md). Installation leaves Jira and GitHub accounts disconnected.

## Install individual skills

All five skills work independently of the shared guides. Choose the ones you need with the [Skills CLI](https://github.com/vercel-labs/skills). The version below requires Node.js 22.20.0 or later.

```sh
npx skills@1.11.0 add h0ngwon/agent-workflow-kit
```

To install just the code review skill for a Codex project, run the following commands. For another skill, replace `review-changes` with its name from the table.

```sh
npx skills@1.11.0 add h0ngwon/agent-workflow-kit --skill review-changes -a codex
npx skills@1.11.0 list
```

The Skills CLI can overwrite files. If you already ran `init`, you can skip reinstalling the same skills.

## Optional design and React packs

```sh
npx github:h0ngwon/agent-workflow-kit --list
npx github:h0ngwon/agent-workflow-kit init --pack all
npx github:h0ngwon/agent-workflow-kit init --pack all --check
```

Use `--list` to see skill names grouped by pack. Every `--pack` installation includes the default files.

| Option | Additional skills | Source |
| --- | --- | --- |
| `--pack design` | 21 skills covering responsive layouts, accessibility, typography, and more | [Impeccable · a9bf70f](https://github.com/pbakaus/impeccable/tree/a9bf70f1ab2bb66f89c8d63bf30208c151b12629/.agents/skills) |
| `--pack react` | 3 skills for component composition, React performance, and web design reviews | [Vercel Agent Skills · e23951b](https://github.com/vercel-labs/agent-skills/tree/e23951b8cad2f4b1e7e176c5731127c1263fe86f/skills) |
| `--pack all` | 24 additional skills plus the 5 built-in skills, for 29 total | Both repositories above |

The [installer](cli.mjs) fetches external skills from pinned commits. With `--pack`, even previews and checks require Git and network access. Each source repository's terms apply to its skills.

## Verify the installation

```sh
npx github:h0ngwon/agent-workflow-kit init --check
```

The default check covers 17 files. Missing files cause exit code 1. The check reports the paths of locally modified files and allows those changes.

- **Missing files** — Repeat the installation with the same path and options, omitting `--check`.
- **Path conflict** — Installation stops if a file occupies a required directory path or the path contains a symbolic link. Use the real directory path.
- **Skill missing from the agent** — Reopen the project or include `.agents/skills/<name>/SKILL.md` in your request.
- **External download failed** — Check Git and your access to the source repository. A local copy of the kit supports offline installation of the default files.

## Update or remove the kit

```sh
npx github:h0ngwon/agent-workflow-kit#main init --dry-run
```

To add missing files, rerun the command without `--dry-run`. Compare files marked as preserved and apply the changes you need manually. If you use a local clone, update it first with `git -C ../agent-workflow-kit pull --ff-only`.

To uninstall, review the Git diff from installation and remove only the files and links the kit added. Other skills may share the `.agents/` directory.

If you installed `review-changes` with the Skills CLI, check for updates with `npx skills@1.11.0 check` and remove it with `npx skills@1.11.0 remove review-changes -a codex`.

## Tests

Run the kit's tests from the root of this repository.

```sh
npm test
```

## References

- [mattpocock/skills](https://github.com/mattpocock/skills) — Task-specific development skills and version pinning
- [Superpowers](https://github.com/obra/superpowers) — Planning, test-driven development, and debugging
- [Anthropic Skills](https://github.com/anthropics/skills) — Examples of document processing and skill authoring
