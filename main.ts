// Last Words at 1 Percent — make.fun entry.
// Writes one line, the last words of a phone at 1% battery, to entry.txt.
// Node standard library only; deterministic and fully offline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The dying phone's last words. The sentence it was typing will never
// arrive; the "typing..." indicator on his screen will never clear.
// Tightened so the punchline lands on the final word.
const LINE =
  "His screen still says 'typing\u2026'. Let him wait. I can't finish your sentence and die.";

// Validate the entry against the bounty rules before writing anything.
if (/[\n\r]/.test(LINE)) {
  throw new Error("entry must be a single line (no newline characters)");
}
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${charCount} characters to ${outPath}`);
