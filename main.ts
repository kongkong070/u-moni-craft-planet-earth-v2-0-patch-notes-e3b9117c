// Planet Earth v2.0 Patch Notes
// Writes a single changelog line to /output/entry.txt.
// The grader mounts /output as a bind mount, so the output directory itself
// is never removed — only its children are cleared before writing.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Known issue: the Moon is still 384,400 km away; moving it closer was deprioritised as 'cosmetic'.";

function clearChildren(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function validate(line: string): void {
  // Mirror the sealed gate: 1 to 180 characters, not only white space.
  if (line.length < 1 || line.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  validate(LINE);
  clearChildren(outDir);
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
