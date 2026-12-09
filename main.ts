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

// Write the line as UTF-8, with a trailing newline so it is one clean line.
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
