# 작업별 문서와 스킬

처음 적용할 때 [프로젝트 설정](../../.agents/PROJECT.md)에 사용할 도구와 팀 규칙을 정한다. 아래 표에서 이번 작업에 해당하는 행만 확인한다.

| 작업 | 기준 문서 | 선택할 수 있는 내장 스킬 |
| --- | --- | --- |
| 프로젝트 파악 | [작업 진입점](../../AGENTS.md) | [project-setup](../../.agents/skills/project-setup/SKILL.md) |
| 이슈 정리와 착수 | [브랜치와 이슈 상태](branch-workflow.md) | [jira-ticket](../../.agents/skills/jira-ticket/SKILL.md) |
| 작업 분담 | [에이전트 작업 흐름](agent-workflow.md) | |
| 구현 | [코드 작성](coding-conventions.md) · [화면 설계](../../.agents/DESIGN.md) | |
| 구조와 성능 개선 | [리팩토링](refactoring.md) | [refactor-safely](../../.agents/skills/refactor-safely/SKILL.md) |
| 검증과 리뷰 | [테스트](testing.md) · [코드 리뷰](code-review.md) | [review-changes](../../.agents/skills/review-changes/SKILL.md) |
| 제출과 병합 | [PR과 배포](pull-requests.md) | [verify-merge](../../.agents/skills/verify-merge/SKILL.md) |

## 경로별 지침

여러 패키지가 서로 다른 규칙을 쓴다면 해당 폴더에만 AGENTS.md를 추가한다. 공통 기준은 루트에 두고 아래처럼 차이만 적는다.

> 이 패키지는 공개 라이브러리다. 반환 타입을 바꿀 때 소비자 예제까지 컴파일한다. 생성 파일의 원본은 스키마이며 생성 결과를 직접 편집하지 않는다.

스킬 자동 탐색을 지원하지 않는 도구에서는 표의 SKILL.md를 직접 열어 같은 절차를 적용할 수 있다.
