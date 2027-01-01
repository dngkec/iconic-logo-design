#!/usr/bin/env node
import { cpSync, lstatSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const source = fileURLToPath(new URL('./skill/', import.meta.url));
const target = join(homedir(), '.agents', 'skills', 'iconic-logo-design');

function snapshot(path) {
  const stat = lstatSync(path);
  if (stat.isFile()) return readFileSync(path);
  if (!stat.isDirectory()) throw new Error(`Refusing symlink or special file at ${path}`);
  return new Map(readdirSync(path).map(name => [name, snapshot(join(path, name))]));
}

function install() {
  const files = snapshot(source);
  if (lstatSync(target, { throwIfNoEntry: false })) {
    if (!isDeepStrictEqual(files, snapshot(target))) {
      throw new Error(`Existing installation differs. No files changed at ${target}`);
    }
    console.log(`Already installed at ${target}`);
    return;
  }

  mkdirSync(dirname(target), { recursive: true });
  // Claim the destination exclusively before copying or rolling back.
  mkdirSync(target);
  try {
    cpSync(source, target, { recursive: true, force: false, errorOnExist: true });
  } catch (error) {
    rmSync(target, { recursive: true, force: true });
    throw error;
  }
  console.log(`Installed at ${target}`);
}

const args = process.argv.slice(2);
if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
  console.log(`Usage: node install.mjs [--help]\nInstall the Codex skill at ${target}. Existing files are preserved.`);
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
