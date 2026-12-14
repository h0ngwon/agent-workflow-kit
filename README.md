# Agent Workflow Kit

**AI 코딩 에이전트와 함께 일하는 팀을 위한 한국어 작업 지침과 스킬 모음**입니다. 이슈 착수부터 코드 리뷰, 테스트, 병합 후 상태 확인까지 같은 기준으로 진행할 수 있습니다.

[빠른 시작](#빠른-시작) · [스킬 예시](#내장-스킬-5개) · [선택 설치](#선택-설치) · [업데이트와 제거](#업데이트와-제거) · [문제 해결](#문제-해결)

| 필요한 구성 | 설치 방법 | 결과 |
| --- | --- | --- |
| 처음 도입하는 프로젝트 | 아래 기본 설치 | 공통 지침과 문서 12개 + 내장 스킬 5개 |
| UI 또는 React 프로젝트 | 기본 명령에 `--pack design`, `--pack react` 또는 `--pack all` 추가 | 최대 29개 스킬 |
| 이슈 초안만 필요한 프로젝트 | [Skills CLI로 단독 설치](#이슈-초안-스킬만-설치) | `jira-ticket` 1개 |

## 빠른 시작

**적용할 프로젝트의 루트**에서 실행하세요. Python 3.9 이상과 Git을 사용합니다. 아래 명령은 키트를 상위 폴더에 따로 내려받고 현재 폴더(`.`)에 설치합니다. 이미 키트를 받았다면 첫 줄을 건너뛰세요.

```sh
git clone https://github.com/h0ngwon/agent-workflow-kit.git ../agent-workflow-kit
python3 ../agent-workflow-kit/install.py --list
python3 ../agent-workflow-kit/install.py . --dry-run
```

추가 예정 목록과 기존 유지 파일을 확인한 다음 설치합니다.

```sh
python3 ../agent-workflow-kit/install.py .
python3 ../agent-workflow-kit/install.py . --check
```

빈 프로젝트에 기본 설치했다면 다음 결과가 나옵니다.

```text
필수 파일 17개 · 누락 0개 · 내용이 다른 기존 파일 0개
```

- `--list`는 대상 경로 없이 내장·외부 스킬 이름을 모두 보여 줍니다. 기본 설치와 목록 조회는 키트를 받은 후 오프라인에서도 동작합니다.
- `--check`는 파일 존재 여부를 검사합니다. 누락 시 종료 코드 1을 반환합니다. 내용이 다른 파일은 경로를 표시하고 정상으로 처리하므로 팀에서 수정한 지침을 유지할 수 있습니다. 내용의 유효성이나 에이전트 인식 여부는 별도로 확인하세요.
- 기존 파일은 덮어쓰지 않습니다. 대상 프로젝트의 README, Git 이력, 전역 설정, 앱 의존성도 변경하지 않습니다.

### 설치 후 첫 작업

1. [프로젝트 설정](.agents/PROJECT.md)에 개발·테스트 명령, 기준 브랜치, 이슈 관리 방식을 기록하세요. [공통 지침](AGENTS.md)은 여러 프로젝트에서 공유할 규칙을 담습니다.
2. 기존 `AGENTS.md`를 유지했다면 아래 한 줄을 적절한 위치에 병합하세요.

   ```md
   작업 전 [프로젝트 설정](.agents/PROJECT.md)과 [작업 문서](docs/agents/README.md)에서 해당 지침을 확인한다.
   ```

3. 프로젝트 루트에서 새 세션을 열고 먼저 읽기 전용으로 확인하세요.

> `$project-setup` 이 저장소의 README, CI, 잠금 파일에서 개발·테스트 명령을 찾아 근거 경로와 함께 알려 줘. 아직 파일은 수정하지 마.

### 다른 환경에서 설치

- **Windows PowerShell**에서는 예시의 `python3` 대신 `py -3`을 사용할 수 있습니다. 경로에 공백이 있으면 따옴표로 감싸세요.
- **Git 없이** [키트 ZIP](https://github.com/h0ngwon/agent-workflow-kit/archive/refs/heads/main.zip)을 풀었다면 예시의 `../agent-workflow-kit`을 압축 해제한 경로로 바꾸세요. 외부 묶음 설치에는 Git이 필요합니다.
- **Python 없이** 기본 구성을 복사하려면 `AGENTS.md`, 숨김 폴더 `.agents/`, `docs/agents/`를 같은 상대 경로로 옮기세요. 기존 파일은 먼저 비교하세요.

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

외부 묶음에는 Git과 네트워크가 필요합니다. 원하는 옵션 하나를 선택하세요. 기본 파일도 함께 설치되므로 별도 기본 설치 없이 시작할 수 있습니다.

| 옵션 | 원본과 고정 버전 | 구성 |
| --- | --- | --- |
| `design` | [Impeccable · a9bf70f](https://github.com/pbakaus/impeccable/tree/a9bf70f1ab2bb66f89c8d63bf30208c151b12629/.agents/skills) | 반응형, 접근성 점검, 디자인 컨텍스트, 타이포그래피 등 21개 |
| `react` | [Vercel Agent Skills · e23951b](https://github.com/vercel-labs/agent-skills/tree/e23951b8cad2f4b1e7e176c5731127c1263fe86f/skills) | 컴포넌트 조합, React 성능, 웹 디자인 검토 3개 |
| `all` | 두 묶음 모두 | 내장 5개와 외부 24개, 총 29개 |

```sh
python3 ../agent-workflow-kit/install.py . --pack all --dry-run
python3 ../agent-workflow-kit/install.py . --pack all
python3 ../agent-workflow-kit/install.py . --pack all --check
```

미리보기와 검사에서도 같은 `--pack`을 지정하세요. 외부 묶음은 두 모드 모두 임시 폴더에서 [설치기](install.py)에 고정한 커밋을 읽고 대상에는 쓰지 않습니다. 각 외부 프로젝트의 이용 조건을 확인하세요.

### 이슈 초안 스킬만 설치

Node.js와 npx가 있는 프로젝트에서 [Vercel Skills CLI](https://github.com/vercel-labs/skills)를 사용할 수 있습니다. 아래는 Codex 프로젝트에 설치하는 예입니다. 먼저 같은 이름의 스킬이 없는지 확인하세요. Python 설치기의 파일 보존 규칙은 별도 CLI에 적용되지 않습니다.

```sh
npx skills@1.11.0 add h0ngwon/agent-workflow-kit --list
npx skills@1.11.0 add h0ngwon/agent-workflow-kit --skill jira-ticket -a codex
npx skills@1.11.0 list
```

목록에는 내장 스킬 5개가 표시됩니다. `jira-ticket`은 단독으로 동작하며 나머지 4개는 프로젝트 설정 또는 공통 가이드를 참조합니다. 나머지 스킬을 쓰려면 위의 기본 설치를 사용하세요. CLI로 설치하면 `.agents/skills/jira-ticket/`과 `skills-lock.json`을 확인할 수 있습니다.

## 업데이트와 제거

**Python 설치기**를 사용했다면 프로젝트 루트에서 키트를 갱신한 다음 변경 목록을 검토하세요. 외부 묶음 사용자는 설치 때와 같은 `--pack`을 추가하세요.

```sh
git -C ../agent-workflow-kit pull --ff-only
python3 ../agent-workflow-kit/install.py . --dry-run
```

- 다시 설치하면 누락된 파일만 추가됩니다. `기존 유지`로 표시된 파일은 키트의 같은 경로와 비교한 뒤 필요한 변경만 병합하세요. 팀에서 버전을 고정하려면 `git -C ../agent-workflow-kit rev-parse HEAD` 결과를 기록해 두세요.
- 제거할 때는 설치 당시 변경 내역에서 키트가 추가한 파일만 골라 확인하세요. 직접 편집한 내용은 보관하고 공통 폴더 전체를 삭제하지 마세요. 기존 문서에 추가했던 링크도 확인하세요.
- **Skills CLI**로 단독 설치한 경우 `npx skills@1.11.0 check`로 업데이트를 확인하고 `npx skills@1.11.0 remove jira-ticket -a codex`으로 제거할 수 있습니다. 같은 스킬은 한 가지 방법으로 관리하세요.

## 문제 해결

| 증상 | 확인할 내용 |
| --- | --- |
| 대상 경로 오류 | 현재 폴더가 적용할 프로젝트인지 확인하세요. 새 프로젝트라면 폴더를 먼저 만드세요. |
| 심볼릭 링크 또는 경로 충돌 | 표시된 경로에서 파일과 디렉터리, 링크 여부를 확인하세요. 기존 링크를 보존하고 실제 디렉터리에서 설치하세요. |
| 검사에서 누락 표시 | 같은 경로와 옵션으로 `--dry-run`을 실행한 뒤 누락된 파일을 추가하세요. |
| 스킬이 보이지 않음 | 프로젝트를 다시 열고 `.agents/skills/<이름>/SKILL.md`가 있는지 확인하세요. 자동 탐색을 지원하지 않으면 파일 경로를 요청에 직접 적으세요. |
| 외부 묶음 다운로드 실패 | Git 설치와 원본 저장소 접근을 확인하세요. `--pack`을 빼면 기본 구성은 오프라인으로 설치할 수 있습니다. |

## 함께 참고할 프로젝트

다음 프로젝트는 별도로 설치할 수 있으며 키트의 `--pack all`에는 포함되지 않습니다.

- [mattpocock/skills](https://github.com/mattpocock/skills)에서 개발 작업별 스킬 선택과 버전 고정 방법을 살펴볼 수 있습니다.
- [Superpowers](https://github.com/obra/superpowers)에서 계획 작성, 테스트 주도 개발, 디버깅 절차와 도구별 설치 방법을 비교할 수 있습니다.
- [Anthropic Skills](https://github.com/anthropics/skills)에서 문서 처리와 스킬 작성 예시를 확인할 수 있습니다.

## 검증과 관리

키트 루트에서 다음 명령으로 스킬 목록, 설치 미리보기, 파일 누락, 재실행, 기존 설정 보존, 경로 충돌과 내부 링크를 검사합니다.

```sh
python3 -B -m unittest discover -s tests -v
```

새 지침 또는 내장 스킬을 추가할 때는 [문서 목차](docs/agents/README.md)와 설치기의 파일 목록도 갱신합니다. 공개 변경에는 개인 경로, 비공개 이슈, 인증 정보, 운영 데이터가 섞이지 않았는지 확인합니다.
