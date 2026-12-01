// Send X to @hammsyyh_ — make.fun entry (Node 22, standard library only).
//
// The entry is the X post itself: a short video recommending @hammsyyh_,
// posted natively from a public account. POST.json at the repository root
// names the post's address, and this program's only job is to carry that
// file into the output directory, where the house gate reads it.
//
// In the grader's sandbox the bot dir is /bot and the output dir is
// /output. Outside it, both can be overridden:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The one file that carries the entry: the post's address on X.
const ENTRY_FILE = 'POST.json';

// Where the program looks for the entry, and where it must land.
// The grader runs with /bot and /output; local runs override both.
function dirFromEnv(name: string, fallback: string): string {
  return process.env[name] ?? fallback;
}

const BOT_DIR = dirFromEnv('MAKEFUN_BOT_DIR', '/bot');
const OUTPUT_DIR = dirFromEnv('MAKEFUN_OUTPUT_DIR', '/output');

interface EntryPaths {
  source: string;
  target: string;
}

function resolvePaths(): EntryPaths {
  return {
    source: join(BOT_DIR, ENTRY_FILE),
    target: join(OUTPUT_DIR, ENTRY_FILE),
  };
}

function copyAndVerify(paths: EntryPaths): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  try {
    copyFileSync(paths.source, paths.target);
  } catch (err) {
    console.error(`${ENTRY_FILE} could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
    process.exit(1);
  }
  const copied = readFileSync(paths.target);
  const original = readFileSync(paths.source);
  if (!copied.equals(original)) {
    console.error(`${ENTRY_FILE} copy does not match the original`);
    process.exit(1);
  }
}

function copyEntry(): void {
  copyAndVerify(resolvePaths());
}

function main(): void {
  copyEntry();
}

main();
