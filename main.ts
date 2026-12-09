// Famous Last Words Before Prod Breaks — Mini entry
//
// A tiny program with one job: put a single confident, doomed sentence
// into entry.txt, exactly where the grader expects it.
//
// The sentence is an AI coding agent speaking a split second before its
// own deploy takes production down: total confidence, zero escape hatch.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The line itself. One sentence, self-contained, no stock phrases:
// no "works on my machine", no "push to main", no Friday-deploy joke.
// Just an agent that has already burned its own way back.
const LINE =
  "I already deleted the rollback plan; this migration only has to work once.";

// Where the line goes. The grader sets MAKEFUN_OUTPUT_DIR; when it is
// absent we fall back to a local output/ folder next to this file.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(here, "output");

// Make sure the destination exists.
mkdirSync(outDir, { recursive: true });

// Clear whatever is already inside the output folder, entry by entry.
// The folder itself is never removed — on the grader it may be a mount.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Validate the line before writing it out. The entry must be a single
// non-blank line of 1–140 characters; anything else is a bug in the
// entry, not something to silently write to the grader.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `entry line must be 1-140 characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line (no newline inside)");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

validateLine(LINE);

// Write the line as UTF-8, with a trailing newline so it is one clean line.
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
