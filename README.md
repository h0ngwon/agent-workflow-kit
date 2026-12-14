# Agent Workflow Kit

새 프로젝트를 시작하거나 기존 저장소에 AI 코딩 에이전트를 도입할 때 사용하는 **한국어 개발 지침과 스킬 모음**입니다. 작업 시작, 구현, 리뷰, 리팩토링, 테스트, PR 병합과 이슈 상태 확인까지 한 흐름으로 정리했습니다.

공통 규칙은 [AGENTS.md](AGENTS.md)에 두고, 프로젝트마다 다른 도구와 명령은 [PROJECT.md](.agents/PROJECT.md)에서 관리합니다. 기본 설치에는 네트워크나 이슈 관리 계정이 필요하지 않습니다.

## 빠른 시작

Python 3.9 이상을 사용합니다. 아래 예시는 키트와 적용할 프로젝트가 같은 상위 폴더에 있을 때의 명령입니다. 새 프로젝트라면 먼저 `my-project` 디렉터리를 만드세요.

```sh
git clone https://github.com/h0ngwon/agent-workflow-kit.git
python3 agent-workflow-kit/install.py ./my-project --dry-run
python3 agent-workflow-kit/install.py ./my-project
```

1. 미리보기에서 추가될 파일과 유지할 기존 파일을 확인합니다.
2. 설치 후 대상 저장소의 `.agents/PROJECT.md`에 실행·테스트 명령, 기준 브랜치와 이슈 관리 방식을 적습니다.
3. 기존 `AGENTS.md`가 있으면 아래 문장을 필요한 위치에 병합합니다. 같은 이름의 파일은 자동 수정하지 않습니다.
4. 대상 프로젝트를 작업 루트로 열고 새 세션에서 아래 예시처럼 요청합니다.

```md
작업 전 [프로젝트 설정](.agents/PROJECT.md)과 [작업 문서](docs/agents/README.md)에서 해당 지침을 확인한다.
```

> $project-setup 이 저장소의 README, CI, 잠금 파일을 확인해서 실행 위치와 검증 명령을 정리해 줘. 확인되지 않은 항목은 따로 알려 줘.

설치기는 기본 파일 17개만 추가합니다. 대상의 README, Git 이력, 사용자 전역 설정, 애플리케이션 의존성은 건드리지 않습니다. 다시 실행하면 없는 파일만 추가합니다. 이미 편집한 문서의 업데이트는 키트와 비교해 직접 병합하세요. 심볼릭 링크 또는 파일과 폴더가 충돌하는 경로는 설치 전에 확인합니다.

Python 없이 적용하려면 `AGENTS.md`, 숨김 폴더 `.agents/`, `docs/agents/`를 같은 상대 경로로 복사하세요. 기존 파일은 먼저 비교하세요.

## 어떤 파일부터 볼까요?

| 필요한 작업 | 시작점 |
| --- | --- |
| 실행 명령과 팀 규칙 설정 | [프로젝트 설정](.agents/PROJECT.md) · [모든 가이드](docs/agents/README.md) |
| 작업 분담, 인수인계 | [에이전트 작업 흐름](docs/agents/agent-workflow.md) |
| 브랜치 생성, 이슈 착수·완료 | [브랜치와 이슈](docs/agents/branch-workflow.md) |
| 구현과 화면 변경 | [코드 작성](docs/agents/coding-conventions.md) · [디자인 기준](.agents/DESIGN.md) |
| 이름·중복·복잡도·렌더링 개선 | [리팩토링](docs/agents/refactoring.md) |
| 변경 검증 및 제출 | [테스트](docs/agents/testing.md) · [리뷰](docs/agents/code-review.md) · [PR](docs/agents/pull-requests.md) |

이슈를 사용하지 않으면 상태 변경 단계를 생략합니다. Jira나 GitHub Issues를 사용하는 팀은 **착수 전, PR 등록 후, 병합 후**에 확인할 실제 상태를 지정합니다. 단일 통합 브랜치와 스토리별 통합 브랜치를 모두 지원합니다. 문서를 설치해도 계정이 연결되거나 이슈가 자동으로 변경되지는 않습니다.

## 내장 스킬 5개

| 스킬 | 요청 예시 |
| --- | --- |
| [project-setup](.agents/skills/project-setup/SKILL.md) | 저장소에서 실제로 사용하는 개발 명령을 찾아 프로젝트 설정을 채워 줘. |
| [jira-ticket](.agents/skills/jira-ticket/SKILL.md) | 메모를 이슈 초안으로 정리하고 검증 가능한 완료 조건을 적어 줘. |
| [review-changes](.agents/skills/review-changes/SKILL.md) | 현재 변경에서 데이터 누락이나 권한 회귀가 있는지 재현 조건과 함께 검토해 줘. |
| [refactor-safely](.agents/skills/refactor-safely/SKILL.md) | 중복 계산을 줄이고 같은 입력으로 결과와 시간·공간 복잡도를 비교해 줘. |
| [verify-merge](.agents/skills/verify-merge/SKILL.md) | 리뷰와 CI를 확인하고 병합 가능 여부만 알려 줘. |

도구가 스킬을 자동으로 찾지 못하면 해당 SKILL.md 경로를 요청에 함께 적습니다. 리뷰만 요청했을 때는 댓글 게시나 병합을 진행하지 않습니다.

## 선택 설치

화면 작업이 있는 프로젝트에는 Git과 네트워크를 사용해 외부 스킬을 추가할 수 있습니다. 기본 설치와 함께 실행하거나 나중에 같은 대상에 적용합니다.

```sh
python3 agent-workflow-kit/install.py ./my-project --pack design
python3 agent-workflow-kit/install.py ./my-project --pack react
python3 agent-workflow-kit/install.py ./my-project --pack all
```

| 옵션 | 원본과 고정 버전 | 구성 |
| --- | --- | --- |
| `design` | [Impeccable · a9bf70f](https://github.com/pbakaus/impeccable/tree/a9bf70f1ab2bb66f89c8d63bf30208c151b12629/.agents/skills) | 반응형, 접근성 점검, 디자인 컨텍스트, 타이포그래피 등 21개 |
| `react` | [Vercel Agent Skills · e23951b](https://github.com/vercel-labs/agent-skills/tree/e23951b8cad2f4b1e7e176c5731127c1263fe86f/skills) | 컴포넌트 조합, React 성능, 웹 디자인 검토 3개 |
| `all` | 두 묶음 모두 | 내장 5개와 외부 24개, 총 29개 |

[설치기](install.py)의 PACKS에서 원본과 폴더를 확인할 수 있습니다. 외부 파일은 고정한 커밋에서 직접 가져오며 각 프로젝트의 이용 조건을 따릅니다. 외부 묶음에 `--dry-run`을 사용하면 임시 폴더에서 원본을 확인하고 대상에는 쓰지 않습니다. 디자인 스킬이 제품 맥락을 요청하면 실제 사용자와 사용 목적을 바탕으로 작성하세요.

## 검증과 관리

키트 루트에서 다음 명령으로 설치 미리보기, 재실행, 보존, 경로 충돌, 내부 링크를 검사합니다.

```sh
python3 -B -m unittest discover -s tests -v
```

새 지침 또는 내장 스킬을 추가할 때는 [문서 목차](docs/agents/README.md)와 설치기의 파일 목록도 갱신합니다. 공개 변경에는 개인 경로, 비공개 이슈, 인증 정보, 운영 데이터가 섞이지 않았는지 확인합니다.
