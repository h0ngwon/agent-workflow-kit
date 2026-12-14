import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const cli = fileURLToPath(new URL('../cli.mjs', import.meta.url))
const skills = ['jira-ticket', 'project-setup', 'refactor-safely', 'review-changes', 'verify-merge']

function project(t) {
  const root = mkdtempSync(join(tmpdir(), 'workflow kit-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  return root
}

function run(cwd, args, status = 0) {
  // 기본 동작은 Git이 없는 환경에서도 실행돼야 한다.
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd, encoding: 'utf8', env: { ...process.env, PATH: '' }, timeout: 10000,
  })
  if (result.error) throw result.error
  assert.equal(result.status, status, [args.join(' '), result.stdout, result.stderr].join('\n'))
  return result.stdout
}

function projectFiles(root) {
  return readdirSync(root, { withFileTypes: true }).flatMap(entry => {
    const path = join(root, entry.name)
    return entry.isDirectory() ? projectFiles(path) : [path]
  })
}

test('도움말과 스킬 목록은 프로젝트를 변경하지 않는다', t => {
  const root = project(t)
  assert.match(run(root, ['--help']), /init/)
  const list = run(root, ['--list'])
  for (const name of [...skills, 'adapt', 'typeset', 'vercel-react-best-practices', 'web-design-guidelines']) {
    assert.ok(list.includes(name), name)
  }
  assert.deepEqual(readdirSync(root), [])
})

test('잘못된 인수는 설치 전에 종료 코드 2로 거부한다', t => {
  const root = project(t)
  for (const args of [['--dry-run', '--check'], ['--pack'], ['--pack', 'missing'], ['--unknown']]) {
    run(root, ['init', ...args], 2)
  }
  assert.deepEqual(readdirSync(root), [])
})

test('미리보기와 누락 검사는 파일을 만들지 않는다', t => {
  const root = project(t)
  assert.match(run(root, ['init', '--dry-run']), /추가 예정.*AGENTS\.md/)
  assert.match(run(root, ['init', '--check'], 1), /누락.*AGENTS\.md/)
  assert.deepEqual(readdirSync(root), [])
})

test('Git이 없으면 외부 스킬 설치를 중단하고 기본 파일도 남기지 않는다', t => {
  const root = project(t)
  run(root, ['init', '--pack', 'react'], 1)
  assert.deepEqual(readdirSync(root), [])
  run(root, ['init'])
  run(root, ['init', '--pack', 'react', '--check'], 1)
  run(root, ['init', '--check'])
})

test('공백이 있는 상대 경로에 기본 파일 17개를 설치하고 내부 링크를 확인한다', t => {
  const root = project(t)
  const target = join(root, 'my project')
  mkdirSync(target)
  run(root, ['init', 'my project'])
  assert.deepEqual(readdirSync(root), ['my project'])
  run(target, ['init', '--check'])

  const files = projectFiles(target)
  assert.equal(files.length, 17)
  for (const path of files) {
    const content = readFileSync(path, 'utf8')
    for (const [, link] of content.matchAll(/\]\(([^)#]+)/g)) {
      if (/^https?:\/\//.test(link)) continue
      const destination = resolve(dirname(path), link)
      assert.ok(files.includes(destination), `${path} → ${link}`)
    }
  }
})

test('각 스킬은 단독 설치해도 다른 디렉터리의 문서에 의존하지 않는다', () => {
  for (const name of skills) {
    const dir = join(dirname(cli), '.agents', 'skills', name)
    const content = readFileSync(join(dir, 'SKILL.md'), 'utf8').replaceAll('\r\n', '\n')
    assert.ok(content.startsWith(`---\nname: ${name}\ndescription: `), name)
    assert.doesNotMatch(content, /\]\(\.\.\//, name)
  }
})

test('재설치와 검사에서 사용자가 편집한 파일을 보존한다', t => {
  const root = project(t)
  for (const name of ['AGENTS.md', 'README.md']) writeFileSync(join(root, name), 'local')
  run(root, ['init'])
  writeFileSync(join(root, '.agents/PROJECT.md'), 'local')
  assert.match(run(root, ['init']), /기존 유지.*PROJECT\.md/)
  run(root, ['init', '--check'])
  for (const name of ['AGENTS.md', 'README.md', '.agents/PROJECT.md']) {
    assert.equal(readFileSync(join(root, name), 'utf8'), 'local')
  }
})

test('삭제한 파일은 검사에서 보고하고 재설치할 때 복구한다', t => {
  const root = project(t)
  run(root, ['init'])
  rmSync(join(root, 'docs/agents/testing.md'))
  assert.match(run(root, ['init', '--check'], 1), /누락.*testing\.md/)
  run(root, ['init'])
  assert.ok(statSync(join(root, 'docs/agents/testing.md')).isFile())
  run(root, ['init', '--check'])
})

test('폴더 자리에 파일이 있으면 다른 파일도 추가하지 않는다', t => {
  const root = project(t)
  writeFileSync(join(root, 'docs'), 'keep')
  run(root, ['init'], 1)
  assert.deepEqual(readdirSync(root), ['docs'])
  assert.equal(readFileSync(join(root, 'docs'), 'utf8'), 'keep')
})

test('심볼릭 링크를 따라 프로젝트 밖에 쓰지 않는다', t => {
  const root = project(t)
  const outside = project(t)
  symlinkSync(outside, join(root, '.agents'), process.platform === 'win32' ? 'junction' : 'dir')
  run(root, ['init'], 1)
  assert.deepEqual(readdirSync(outside), [])
  assert.deepEqual(readdirSync(root), ['.agents'])
})
