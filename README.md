# Agent Workflow Kit

프로젝트를 옮길 때마다 [AGENTS.md](AGENTS.md)를 새로 쓰지 않으려고, 자주 쓰는 작업 규칙과 스킬을 한곳에 모았습니다.

코드 리뷰나 리팩토링 기준은 [작업 가이드](docs/agents/README.md)에서 공유하고, 테스트 명령이나 PR 대상 브랜치처럼 프로젝트마다 다른 내용은 [`.agents/PROJECT.md`](.agents/PROJECT.md)에 따로 적습니다.

## 설치

프로젝트 루트에서 실행합니다. Node.js 20 이상과 npx, Git이 필요합니다.

```sh
npx github:h0ngwon/agent-workflow-kit init
```

현재 폴더에 없는 파일만 추가합니다. 설치 전에 목록부터 보려면 `init --dry-run`, 다른 폴더에 설치하려면 `init ../my-project`처럼 경로를 붙입니다.

npm에 같은 이름의 다른 패키지가 있으니 `github:h0ngwon/` 부분까지 포함해서 실행합니다.

```text
AGENTS.md          작업을 시작할 때 읽는 공통 규칙
.agents/
  PROJECT.md       실행 명령, 브랜치, 이슈 관리 방식
  DESIGN.md        UI 작업 기준
  skills/          기본 스킬 5개
docs/agents/       코드 작성, 리뷰, 테스트, PR 등 작업별 가이드
```

기존 `AGENTS.md`는 그대로 둡니다. 새 문서도 읽도록 아래 한 줄만 추가하면 됩니다.

```md
작업 전에 [프로젝트 설정](.agents/PROJECT.md)과 [작업 가이드](docs/agents/README.md)에서 관련 항목을 읽는다.
```

<details>
<summary>로컬 실행과 수동 설치</summary>

한 번 내려받은 뒤에는 기본 설치와 목록 조회에 네트워크가 필요하지 않습니다. 별도 의존성도 없습니다.

```sh
git clone https://github.com/h0ngwon/agent-workflow-kit.git ../agent-workflow-kit
node ../agent-workflow-kit/cli.mjs init --dry-run
node ../agent-workflow-kit/cli.mjs init
```

Git이 없으면 [ZIP](https://github.com/h0ngwon/agent-workflow-kit/archive/refs/heads/main.zip)을 풀고 해당 경로의 `cli.mjs`를 실행합니다. Node.js 없이 직접 복사할 때는 위 구조대로 `AGENTS.md`, 숨김 폴더 `.agents/`, `docs/agents/`를 옮깁니다. 기존 파일은 먼저 비교합니다.

</details>

## 기본 스킬

처음 설치한 뒤에는 프로젝트 루트에서 새 세션을 열고 `$project-setup`으로 시작합니다.

```text
$project-setup CI에서 실제로 돌리는 테스트 명령을 찾아서 .agents/PROJECT.md에 적어 줘.
```

| 스킬 | 용도 |
| --- | --- |
| [project-setup](.agents/skills/project-setup/SKILL.md) | README, CI, 잠금 파일을 보고 프로젝트 설정 작성 |
| [jira-ticket](.agents/skills/jira-ticket/SKILL.md) | 작업 메모를 Jira 또는 GitHub 이슈 초안으로 정리 |
| [review-changes](.agents/skills/review-changes/SKILL.md) | 로컬 변경이나 PR에서 회귀 가능성과 빠진 테스트 확인 |
| [refactor-safely](.agents/skills/refactor-safely/SKILL.md) | [리팩토링](docs/agents/refactoring.md) 전후의 동작과 시간·공간 복잡도 비교 |
| [verify-merge](.agents/skills/verify-merge/SKILL.md) | 리뷰, CI, 병합 가능 여부와 연결된 이슈 상태 확인 |

이슈를 쓰는 팀은 [착수 전, PR 등록 후, 병합 후](docs/agents/branch-workflow.md)에 각각 어떤 상태로 옮길지 `PROJECT.md`에 적습니다. 설치만으로 Jira나 GitHub 계정이 연결되지는 않습니다.

## 스킬만 설치

다섯 스킬 모두 공통 문서 없이 쓸 수 있습니다. [Skills CLI](https://github.com/vercel-labs/skills)로 필요한 것만 고릅니다. 아래 예시의 CLI 버전은 Node.js 22.20.0 이상이 필요합니다.

```sh
npx skills@1.11.0 add h0ngwon/agent-workflow-kit
```

Codex 프로젝트에 코드 리뷰 스킬만 설치하는 예입니다. 다른 스킬은 위 표에서 이름을 골라 `review-changes` 자리에 넣습니다.

```sh
npx skills@1.11.0 add h0ngwon/agent-workflow-kit --skill review-changes -a codex
npx skills@1.11.0 list
```

Skills CLI는 파일을 덮어쓸 수 있습니다. 이미 `init`으로 설치했다면 같은 스킬을 다시 받을 필요가 없습니다.

## 디자인과 React

```sh
npx github:h0ngwon/agent-workflow-kit --list
npx github:h0ngwon/agent-workflow-kit init --pack all
npx github:h0ngwon/agent-workflow-kit init --pack all --check
```

`--list`는 스킬 이름을 묶음별로 출력합니다. `--pack`은 기본 파일도 함께 설치합니다.

| 옵션 | 추가 스킬 | 출처 |
| --- | --- | --- |
| `--pack design` | 반응형 UI, 접근성, 타이포그래피 등 21개 | [Impeccable · a9bf70f](https://github.com/pbakaus/impeccable/tree/a9bf70f1ab2bb66f89c8d63bf30208c151b12629/.agents/skills) |
| `--pack react` | 컴포넌트 조합, React 성능, 웹 디자인 리뷰 3개 | [Vercel Agent Skills · e23951b](https://github.com/vercel-labs/agent-skills/tree/e23951b8cad2f4b1e7e176c5731127c1263fe86f/skills) |
| `--pack all` | 두 묶음 24개와 기본 5개를 합쳐 총 29개 | 위 두 저장소 |

외부 스킬은 [설치기](cli.mjs)에 고정한 커밋에서 가져옵니다. `--pack`을 지정하면 미리보기와 검사에도 Git과 네트워크가 필요합니다. 각 스킬의 이용 조건은 원본 저장소를 따릅니다.

## 설치 확인

```sh
npx github:h0ngwon/agent-workflow-kit init --check
```

기본 설치 기준으로 17개 파일을 검사합니다. 파일이 빠지면 종료 코드 1을 반환합니다. 직접 수정한 파일은 경로만 출력하고 통과합니다.

- **파일 누락** — 설치 때 사용한 경로와 옵션으로 `--check`를 빼고 다시 설치합니다.
- **경로 충돌** — 대상 폴더 자리에 파일이 있거나 경로에 심볼릭 링크가 있으면 설치가 중단됩니다. 실제 디렉터리 경로를 확인합니다.
- **스킬이 보이지 않을 때** — 프로젝트를 다시 열거나 `.agents/skills/<이름>/SKILL.md` 경로를 요청에 직접 적습니다.
- **외부 스킬 다운로드 실패** — Git과 원본 저장소 접근 권한을 확인합니다. 기본 설치는 키트만 받아 두면 오프라인에서도 동작합니다.

## 업데이트와 제거

```sh
npx github:h0ngwon/agent-workflow-kit#main init --dry-run
```

새 파일을 추가하려면 `--dry-run`을 빼고 다시 실행합니다. `기존 유지`로 표시된 파일은 직접 비교해서 필요한 변경만 옮깁니다. 로컬 복제본을 쓴다면 먼저 `git -C ../agent-workflow-kit pull --ff-only`로 갱신합니다.

제거할 때는 설치 당시의 Git 변경 내역을 기준으로 키트가 추가한 파일과 링크만 지웁니다. `.agents/`에는 다른 스킬도 있을 수 있습니다.

Skills CLI로 설치한 `review-changes`는 `npx skills@1.11.0 check`로 업데이트를 확인하고, 제거할 때는 `npx skills@1.11.0 remove review-changes -a codex`를 씁니다.

## 테스트

키트 자체의 테스트는 키트 루트에서 실행합니다.

```sh
npm test
```

## 참고

- [mattpocock/skills](https://github.com/mattpocock/skills) — 개발 작업별 스킬과 버전 고정
- [Superpowers](https://github.com/obra/superpowers) — 작업 계획, 테스트 주도 개발, 디버깅
- [Anthropic Skills](https://github.com/anthropics/skills) — 문서 처리와 스킬 작성 예제
