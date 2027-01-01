import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const installer = fileURLToPath(new URL('./install.mjs', import.meta.url));
const source = fileURLToPath(new URL('./skill/', import.meta.url));

function sandbox(t) {
  const home = mkdtempSync(join(tmpdir(), 'logo-test-'));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const run = (...options) => spawnSync(process.execPath, [...options, installer], {
    cwd: home,
    env: { ...process.env, HOME: home, USERPROFILE: home },
    encoding: 'utf8',
  });
  return { run, target: join(home, '.agents', 'skills', 'iconic-logo-design') };
}

function assertInstalled(target) {
  const files = (dir) => readdirSync(dir, { recursive: true }).sort();
  assert.deepEqual(files(target), files(source));
  for (const file of files(source)) {
    if (lstatSync(join(source, file)).isFile()) {
      assert.deepEqual(readFileSync(join(target, file)), readFileSync(join(source, file)));
    }
  }
}

test('installs all skill files and supports repeat installs', (t) => {
  const { run, target } = sandbox(t);
  for (let attempt = 0; attempt < 2; attempt++) {
    const result = run();
    assert.equal(result.status, 0, result.stderr);
    assertInstalled(target);
  }
});

test('preserves local edits when reinstalling', (t) => {
  const { run, target } = sandbox(t);
  assert.equal(run().status, 0);
  const guide = join(target, 'references', 'production.md');
  writeFileSync(guide, 'local changes');
  assert.notEqual(run().status, 0);
  assert.equal(readFileSync(guide, 'utf8'), 'local changes');
});

const repo = { cwd: dirname(installer) };
const hasTag = spawnSync('git', ['rev-parse', '--verify', 'refs/tags/v1.0.0'], repo).status === 0;

function installLegacy(target) {
  mkdirSync(join(target, 'references'), { recursive: true });
  for (const file of ['SKILL.md', 'references/cases.md', 'references/production.md']) {
    const contents = execFileSync('git', ['show', 'v1.0.0:skill/' + file], repo);
    writeFileSync(join(target, file), contents);
  }
}

test('upgrades an intact v1.0.0 installation', { skip: !hasTag }, (t) => {
  const { run, target } = sandbox(t);
  installLegacy(target);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Updated/);
  assertInstalled(target);
  assert.deepEqual(readdirSync(dirname(target)), ['iconic-logo-design']);
});

test('rejects extra files and symlinks in v1.0.0', { skip: !hasTag }, (t) => {
  const { run, target } = sandbox(t);
  installLegacy(target);
  const extra = join(target, 'my-notes.md');
  writeFileSync(extra, 'keep me');
  assert.notEqual(run().status, 0);
  assert.equal(readFileSync(extra, 'utf8'), 'keep me');
  rmSync(extra);
  const guide = join(target, 'SKILL.md');
  rmSync(guide);
  symlinkSync(join(source, 'SKILL.md'), guide);
  assert.match(run().stderr, /symlink/);
  assert.ok(lstatSync(guide).isSymbolicLink());
});

test('restores v1.0.0 if activating the new copy fails', { skip: !hasTag }, (t) => {
  const { run, target } = sandbox(t);
  installLegacy(target);
  const original = readFileSync(join(target, 'SKILL.md'));
  const inject = `
    import fs from 'node:fs';
    import { syncBuiltinESMExports } from 'node:module';
    const rename = fs.renameSync;
    fs.renameSync = (from, to) => {
      if (from.endsWith('next')) throw new Error('activation failed');
      rename(from, to);
    };
    syncBuiltinESMExports();
  `;
  const result = run('--import', 'data:text/javascript,' + encodeURIComponent(inject));
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /activation failed/);
  assert.deepEqual(readFileSync(join(target, 'SKILL.md')), original);
  assert.deepEqual(readdirSync(dirname(target)), ['iconic-logo-design']);
});
