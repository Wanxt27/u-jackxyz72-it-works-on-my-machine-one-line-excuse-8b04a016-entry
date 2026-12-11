// One-line excuse for the make.fun bounty
// "It Works on My Machine: One Line Excuse".
// Writes a single line (at most 200 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "because my database had only one user — me, test123 — so search was flawless until 9:31 a.m., when Mrs. Alvarez, our first customer, searched her own name and got 'No results found.'";

function main(): void {
  const charCount = [...excuse].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${charCount}`);
  }
  if (excuse.includes("\n") || excuse.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (excuse !== excuse.trim()) {
    throw new Error("excuse must not have leading or trailing whitespace");
  }

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
}

main();
