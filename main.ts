import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// makefun anchor 2c44f469ec342531932caa1f7fffebb1815e6940 round 34501670
// One-Star Review, Written by the Cat: a house cat reviews its owner's
// work-from-home setup. The grievance is feline and specific — ignored
// all day, loud typing, and the warm laptop stolen — and the punchline
// flips ownership: the office is the cat's, not the human's.
const line =
  "One star: he works from home yet ignores me all day, types loudly, and steals my warm laptop — this office is mine.";

// Length guard: the gate requires 1 to 130 characters, one line.
if (line.length < 1 || line.length > 130 || line.includes("\n")) {
  throw new Error(`entry must be 1-130 chars on one line, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the one line, so its
// character count is the line's character count.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
