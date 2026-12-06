// One Line, No Mercy: Roast Your Codebase — make.fun entry.
// Writes a single roast line to entry.txt in the output directory.
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output
// (the grader's mount). For a local run where /output does not exist,
// fall back to an `output/` directory next to this file. The output
// directory itself is never deleted — only the files inside it are
// cleared, so a mounted /output keeps working.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "The 900-line function doEverything() does everything except the one thing it was written for, and nobody will touch it because it somehow works.";

// Fail loudly instead of writing an entry the gate would refuse:
// exactly one line, 1–180 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Roast line must be a single line of 1-180 characters, got ${LINE.length}`);
}

function resolveOutputDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return process.env.MAKEFUN_OUTPUT_DIR;
  }
  if (existsSync("/output")) {
    return "/output";
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const outputDir = resolveOutputDir();

// Clear only the entries inside the output directory, never the
// directory itself (on the grader /output is a root-owned mount).
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

// Write exactly the line, no trailing newline, so the file's byte
// count is the line's character count and every run is identical.
writeFileSync(join(outputDir, "entry.txt"), LINE, { encoding: "utf8" });
