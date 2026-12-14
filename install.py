"""프로젝트용 문서와 선택한 에이전트 스킬을 기존 파일 보존 방식으로 설치한다."""

import argparse
import io
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BUILTINS = ("project-setup", "jira-ticket", "review-changes", "refactor-safely", "verify-merge")
GUIDES = ("README", "branch-workflow", "agent-workflow", "coding-conventions",
          "testing", "code-review", "refactoring", "pull-requests")
IMPECCABLE = """
adapt animate arrange audit bolder clarify colorize critique delight distill
extract frontend-design harden normalize onboard optimize overdrive polish
quieter teach-impeccable typeset
""".split()
# 외부 스킬의 배포 폴더명과 원본 경로가 다른 경우를 명시한다.
PACKS = {
    "design": (
        "pbakaus/impeccable", "a9bf70f1ab2bb66f89c8d63bf30208c151b12629",
        {name: f".agents/skills/{name}" for name in IMPECCABLE},
    ),
    "react": (
        "vercel-labs/agent-skills", "e23951b8cad2f4b1e7e176c5731127c1263fe86f",
        {
            "vercel-composition-patterns": "skills/composition-patterns",
            "vercel-react-best-practices": "skills/react-best-practices",
            "web-design-guidelines": "skills/web-design-guidelines",
        },
    ),
}


def core_files():
    paths = ["AGENTS.md", ".agents/AGENTS.md", ".agents/DESIGN.md", ".agents/PROJECT.md"]
    paths.extend(f"docs/agents/{name}.md" for name in GUIDES)
    paths.extend(f".agents/skills/{name}/SKILL.md" for name in BUILTINS)
    return {Path(name): (ROOT / name).read_bytes() for name in paths}


def external_files(pack):
    repo, revision, folders = PACKS[pack]
    with tempfile.TemporaryDirectory() as tmp:
        def git(*args):
            return subprocess.check_output(["git", "-C", tmp, *args], timeout=120)

        git("init", "--quiet")
        git("fetch", "--quiet", "--depth=1", "--no-tags",
            f"https://github.com/{repo}.git", revision)
        if git("rev-parse", "FETCH_HEAD").decode().strip() != revision:
            raise ValueError(f"{repo} 커밋 불일치")
        data = git("archive", "--format=zip", revision, "--", *folders.values())

    files = {}
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        for name, source in folders.items():
            target = Path(".agents/skills") / name
            for member in archive.namelist():
                if not member.startswith(source + "/") or not member.endswith((".md", "/metadata.json")):
                    continue
                path = Path(member[len(source) + 1:])
                if path.is_absolute() or ".." in path.parts or "\\" in member:
                    raise ValueError(member)
                files[target / path] = archive.read(member)
            if target / "SKILL.md" not in files:
                raise ValueError(f"{name}에 SKILL.md 없음")
    return files


def destination(root, relative):
    path = root
    for component in relative.parts:
        path = path / component
        if path.is_symlink():
            raise ValueError(f"심볼릭 링크에는 설치할 수 없습니다: {path}")
    return path


def install(target, files, dry_run=False, check=False):
    # 먼저 모든 경로를 검사해 충돌한 디렉터리나 링크에 쓰지 않는다.
    pending, kept = [], []
    for relative, data in files.items():
        path = destination(target, relative)
        if path.is_file():
            if path.read_bytes() != data:
                kept.append(relative)
        elif path.exists() or any(p.exists() and not p.is_dir() for p in path.parents):
            raise ValueError(f"대상 경로 충돌: {path}")
        else:
            pending.append(relative)

    for relative in kept:
        print("기존 유지", relative)
    if check:
        for relative in pending:
            print("누락", relative)
        print(f"필수 파일 {len(files)}개 · 누락 {len(pending)}개 · 내용이 다른 기존 파일 {len(kept)}개")
        return not pending

    for relative in pending:
        print("추가 예정" if dry_run else "추가", relative)
        if not dry_run:
            path = destination(target, relative)
            path.parent.mkdir(parents=True, exist_ok=True)
            with path.open("xb") as output:
                output.write(files[relative])
    print(f"추가 대상 {len(pending)}개 · 내용이 다른 기존 파일 {len(kept)}개")
    if Path("AGENTS.md") in kept:
        print("기존 AGENTS.md에 [작업 문서](docs/agents/README.md) 링크를 병합하세요.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("target", type=Path, nargs="?", help="이미 존재하는 프로젝트 루트")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--list", action="store_true", help="네트워크 없이 내장 및 선택 스킬 목록 출력")
    mode.add_argument("--dry-run", action="store_true", help="대상에 쓰지 않고 변경 목록 확인")
    mode.add_argument("--check", action="store_true", help="파일 존재 여부 확인. 누락 시 종료 코드 1")
    parser.add_argument("--pack", choices=(*PACKS, "all"), help="외부 스킬도 설치 (Git과 네트워크 필요)")
    args = parser.parse_args()
    if args.list:
        if args.target or args.pack:
            parser.error("--list는 대상 경로나 --pack 없이 사용하세요.")
        print(f"기본 ({len(BUILTINS)})", *BUILTINS)
        for pack, (_, _, folders) in PACKS.items():
            print(f"--pack {pack} ({len(folders)})", *folders)
        return

    if args.target is None:
        parser.error("대상 프로젝트 경로를 지정하세요.")
    if not args.target.is_dir() or args.target.is_symlink():
        parser.error("대상은 심볼릭 링크가 아닌 기존 디렉터리여야 합니다.")
    files = core_files()
    for pack in PACKS:
        if args.pack in (pack, "all"):
            files.update(external_files(pack))
    complete = install(args.target.resolve(), files, dry_run=args.dry_run, check=args.check)
    if args.check and not complete:
        sys.exit(1)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, subprocess.SubprocessError, zipfile.BadZipFile) as error:
        sys.exit(f"설치 중단: {error}")
