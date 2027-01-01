#!/usr/bin/env node
import { createHash } from 'node:crypto';
import {
  cpSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const source = fileURLToPath(new URL('./skill/', import.meta.url));
const target = join(homedir(), '.agents', 'skills', 'iconic-logo-design');

// Only replace a byte-for-byte match of the complete v1.0.0 release tree.
const legacy = new Map([
  ['SKILL.md', '874639973841012c574bc125ca010d86d46cc070286d0648f6c0c0a334d25bfa'],
  ['references', new Map([
    ['cases.md', '349308d4fb8f28f19b00cbda873ef52d7f0d2712b49b63468ace188b27be0ea0'],
    ['production.md', 'cc011ca5ac80c4c13f70e9302423a4ab04406541faafec979362e54f96f1f8ed'],
  ])],
]);

function snapshot(path) {
  const stat = lstatSync(path);
  if (stat.isFile()) return createHash('sha256').update(readFileSync(path)).digest('hex');
  if (!stat.isDirectory()) throw new Error(`Refusing symlink or special file at ${path}`);
  return new Map(readdirSync(path).map(name => [name, snapshot(join(path, name))]));
}

function install() {
  const files = snapshot(source);
  const exists = lstatSync(target, { throwIfNoEntry: false });
  if (exists) {
    const current = snapshot(target);
    if (isDeepStrictEqual(files, current)) {
      console.log(`Already installed at ${target}`);
      return;
    }
    if (!isDeepStrictEqual(legacy, current)) {
      throw new Error(`Existing installation differs. No files changed at ${target}`);
    }
  }

  mkdirSync(dirname(target), { recursive: true });
  const stage = mkdtempSync(target + '.tmp-');
  const next = join(stage, 'next');
  const previous = join(stage, 'previous');
  try {
    cpSync(source, next, { recursive: true });
    if (exists) renameSync(target, previous);
    try {
      if (exists && !isDeepStrictEqual(snapshot(previous), legacy)) {
        throw new Error('Installation changed during upgrade.');
      }
      renameSync(next, target);
    } catch (error) {
      if (exists) renameSync(previous, target);
      throw error;
    }
    if (exists) rmSync(previous, { recursive: true });
  } finally {
    // Leave the backup recoverable if the OS also refuses the rollback.
    if (!lstatSync(previous, { throwIfNoEntry: false })) rmSync(stage, { recursive: true });
  }
  console.log(`${exists ? 'Updated' : 'Installed'} at ${target}`);
}

const args = process.argv.slice(2);
if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
  console.log(`Usage: node install.mjs [--help]\nInstall the Codex skill at ${target}. Updates pristine v1.0.0 installations and preserves local edits.`);
} else if (args.length) {
  console.error('Unknown arguments. Run with --help for usage.');
  process.exitCode = 2;
} else {
  try {
    install();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
