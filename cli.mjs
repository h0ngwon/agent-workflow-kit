#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import {
  lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const skills = ['project-setup', 'jira-ticket', 'review-changes', 'refactor-safely', 'verify-merge'];
const guides = ['README', 'branch-workflow', 'agent-workflow', 'coding-conventions',
  'testing', 'code-review', 'refactoring', 'pull-requests'];
const design = [
  'adapt', 'animate', 'arrange', 'audit', 'bolder', 'clarify', 'colorize', 'critique',
  'delight', 'distill', 'extract', 'frontend-design', 'harden', 'normalize', 'onboard',
  'optimize', 'overdrive', 'polish', 'quieter', 'teach-impeccable', 'typeset',
];
const packs = {
  design: {
    repo: 'pbakaus/impeccable',
    commit: 'a9bf70f1ab2bb66f89c8d63bf30208c151b12629',
    folders: Object.fromEntries(design.map(name => [name, '.agents/skills/' + name])),
  },
  react: {
    repo: 'vercel-labs/agent-skills',
    commit: 'e23951b8cad2f4b1e7e176c5731127c1263fe86f',
    folders: {
      'vercel-composition-patterns': 'skills/composition-patterns',
      'vercel-react-best-practices': 'skills/react-best-practices',
      'web-design-guidelines': 'skills/web-design-guidelines',
    },
  },
};

const usage = [
  'agent-workflow-kit init [대상 폴더] [--dry-run | --check] [--pack design|react|all]',
  'agent-workflow-kit --list',
  '',
  '대상 생략 시 현재 폴더에 없는 파일만 추가합니다.',
  '--dry-run  변경 목록만 출력',
  '--check    파일 누락 시 종료 코드 1',
  '--list     기본 및 선택 스킬 목록 출력',
].join('\n');

function coreFiles() {
  const paths = [
    'AGENTS.md', '.agents/AGENTS.md', '.agents/DESIGN.md', '.agents/PROJECT.md',
    ...guides.map(name => 'docs/agents/' + name + '.md'),
    ...skills.map(name => '.agents/skills/' + name + '/SKILL.md'),
  ];
  return new Map(paths.map(path => [path, readFileSync(new URL(path, import.meta.url))]));
}

function addPack(files, { repo, commit, folders }) {
  const cwd = mkdtempSync(join(tmpdir(), 'agent-workflow-kit-'));
  // Git 훅에서 실행해도 대상 프로젝트의 저장소를 재사용하지 않는다.
  const env = { ...process.env, GIT_TERMINAL_PROMPT: '0' };
  for (const key of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_COMMON_DIR', 'GIT_INDEX_FILE', 'GIT_OBJECT_DIRECTORY']) {
    delete env[key];
  }
  const git = (...args) => execFileSync('git', args, {
    cwd, env, timeout: 120000, maxBuffer: 16 * 1024 * 1024,
  });

  try {
    git('init', '--bare', '--quiet');
    git('fetch', '--quiet', '--no-tags', '--depth=1', 'https://github.com/' + repo + '.git', commit);
    if (git('rev-parse', 'FETCH_HEAD').toString().trim() !== commit) {
      throw new Error(repo + ' 커밋 불일치');
    }

    // 체크아웃 없이 지정한 폴더의 일반 파일만 읽는다.
    const tree = git('ls-tree', '-rz', commit, '--', ...Object.values(folders)).toString().split('\0');
    for (const [name, folder] of Object.entries(folders)) {
      const dest = '.agents/skills/' + name + '/';
      for (const entry of tree) {
        const match = /^100(?:644|755) blob ([a-f0-9]+)\t(.+)$/.exec(entry);
        if (!match || !match[2].startsWith(folder + '/')) continue;
        const path = match[2].slice(folder.length + 1);
        if (!path.endsWith('.md') && path.split('/').at(-1) !== 'metadata.json') continue;
        if (path.split('/').some(part => !part || part === '.' || part === '..' || /[\\:]/.test(part))) {
          throw new Error('잘못된 스킬 경로 ' + path);
        }
        files.set(dest + path, git('cat-file', 'blob', match[1]));
      }
      if (!files.has(dest + 'SKILL.md')) throw new Error(folder + '에 SKILL.md 없음');
    }
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

function inspect(root, relative) {
  let path = root;
  const parts = relative.split('/');
  for (const [i, part] of parts.entries()) {
    path = join(path, part);
    const stat = lstatSync(path, { throwIfNoEntry: false });
    if (!stat) return false;
    if (stat.isSymbolicLink()) throw new Error('심볼릭 링크 경로 ' + path);
    if (i === parts.length - 1 ? !stat.isFile() : !stat.isDirectory()) {
      throw new Error('대상 경로 충돌 ' + path);
    }
  }
  return true;
}

function install(root, files, { check, 'dry-run': preview }) {
  // 경로 충돌로 일부 파일만 설치되는 일을 막기 위해 쓰기 전에 전부 검사한다.
  const missing = [];
  const changed = [];
  for (const [path, data] of files) {
    if (!inspect(root, path)) missing.push(path);
    else if (!readFileSync(join(root, path)).equals(data)) changed.push(path);
  }
  for (const path of changed) console.log('기존 유지', path);
  if (check) {
    for (const path of missing) console.log('누락', path);
    console.log(`필수 파일 ${files.size}개 · 누락 ${missing.length}개 · 내용이 다른 기존 파일 ${changed.length}개`);
    if (missing.length) process.exitCode = 1;
    return;
  }

  for (const path of missing) {
    if (!preview) {
      inspect(root, path);
      mkdirSync(dirname(join(root, path)), { recursive: true });
      writeFileSync(join(root, path), files.get(path), { flag: 'wx' });
    }
    console.log(preview ? '추가 예정' : '추가', path);
  }
  console.log(`추가 대상 ${missing.length}개 · 내용이 다른 기존 파일 ${changed.length}개`);
  if (changed.includes('AGENTS.md')) console.log('기존 AGENTS.md에 docs/agents/README.md 링크를 추가하세요.');
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      list: { type: 'boolean' },
      check: { type: 'boolean' },
      'dry-run': { type: 'boolean' },
      pack: { type: 'string' },
    },
  });
  if (values.help || process.argv.length === 2) return console.log(usage);
  const [command, target = '.'] = positionals;
  const { pack } = values;
  if (values.list && !positionals.length && Object.keys(values).length === 1) {
    console.log('기본 (' + skills.length + ')', ...skills);
    for (const [key, { folders }] of Object.entries(packs)) {
      console.log('--pack', key, '(' + Object.keys(folders).length + ')', ...Object.keys(folders));
    }
    return;
  }
  if (command !== 'init' || !target || positionals.length > 2 || values.list ||
      (values.check && values['dry-run']) ||
      (pack !== undefined && pack !== 'all' && !Object.hasOwn(packs, pack))) {
    console.error(usage);
    process.exitCode = 2;
    return;
  }

  const path = resolve(target);
  if (!lstatSync(path, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error('실제 디렉터리를 지정하세요. ' + path);
  }
  const root = realpathSync(path);
  const files = coreFiles();
  for (const [name, config] of Object.entries(packs)) {
    if (pack === name || pack === 'all') addPack(files, config);
  }
  install(root, files, values);
}

try {
  main();
} catch (error) {
  console.error('설치 중단', error.message);
  process.exitCode = error.code?.startsWith('ERR_PARSE_ARGS') ? 2 : 1;
}
