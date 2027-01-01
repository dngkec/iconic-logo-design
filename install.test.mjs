import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const installer = fileURLToPath(new URL('./install.mjs', import.meta.url));

function sandbox(t) {
  const home = mkdtempSync(join(tmpdir(), 'logo-test-'));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const run = () => spawnSync(process.execPath, [installer], {
    cwd: home,
    env: { ...process.env, HOME: home, USERPROFILE: home },
    encoding: 'utf8',
  });
  return { run, target: join(home, '.agents', 'skills', 'iconic-logo-design') };
}

test('installs all skill files and supports repeat installs', (t) => {
  const { run, target } = sandbox(t);
  for (let attempt = 0; attempt < 2; attempt++) {
    const result = run();
    assert.equal(result.status, 0, result.stderr);
    for (const file of ['SKILL.md', 'references/cases.md', 'references/production.md']) {
      const source = new URL('./skill/' + file, import.meta.url);
      assert.deepEqual(readFileSync(join(target, file)), readFileSync(source));
    }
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
