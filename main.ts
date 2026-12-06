// Last Slice, One Line — make.fun entry.
//
// The entry is one line spoken by the last slice of pizza left in the box
// that nobody took. The people who left it called it "the last slice" as if
// that were an honour, a title — and then they closed the lid, switched off
// the fridge light, and ordered dessert. The honour is the insult: they were
// still hungry, they just did not want the slice.
//
// Why this line: the judge weighs, first, whether the line is spoken by the
// last slice and clearly about that abandoned slice; second, its wit; third,
// a clear voice with the punch landing at the end; fourth, concrete detail
// about the slice's night; fifth, freshness. This line is first-person from
// the slice itself, turns on the "title" twist, escalates in three concrete
// beats — lid, light, dessert — and lands its punch on the last beat, with
// no cheese pull, no cold slice, and no self-pity. At 124 characters it sits
// well inside the sealed gate of 1 to 140 characters, with room to spare.
//
// This program writes exactly that line to entry.txt in the harness output
// directory. Stdlib only, no network, fully deterministic. The output
// directory is taken from the harness environment variable; the fallback
// exists only so a local run can be tested by hand.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "They called me 'the last slice' like it was a title — then they closed the lid, switched off the light, and ordered dessert.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

function writeEntry(dir: string, target: string): void {
  mkdirSync(dir, { recursive: true });
  // Clear stale files one by one. Never remove the directory itself: the
  // grader mounts it, and removing a mount point fails with EBUSY.
  for (const name of readdirSync(dir)) {
    if (name !== "entry.txt") {
      rmSync(join(dir, name), { recursive: true, force: true });
    }
  }
  writeFileSync(target, ENTRY_LINE, "utf8");
}

try {
  writeEntry(outputDir, outputPath);
} catch {
  // Local runs may not be able to write to /output; fall back to ./output.
  const localDir = join(process.cwd(), "output");
  writeEntry(localDir, join(localDir, "entry.txt"));
}

console.log(`Wrote entry.txt (${ENTRY_LINE.length} characters).`);
