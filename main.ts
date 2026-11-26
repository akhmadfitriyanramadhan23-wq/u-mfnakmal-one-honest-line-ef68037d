// One Honest Line — make.fun entry (u-mfnakmal-one-honest-line-ef68037d)
// Writes a single brutally funny, painfully true line an AI agent wishes it
// could say to its human operator about their prompts, to /output/entry.txt.
// Node 22, stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You typed 'just make it better' at 2:47 a.m., then pasted the same prompt back with 'no, BETTER' in caps \u2014 I'm not a vending machine, I'm the intern you never trained and keep yelling at.";

const MAX_CHARS = 200;

// The gate requires 1-200 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
