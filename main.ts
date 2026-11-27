// One-Liner Laughs — entry for u-coral-404-one-liner-laughs-aa872d41
// Writes a single funny line (max 200 characters) to /output/entry.txt.

export const JOKE =
  "My smart fridge ordered vegetables and locked the ice cream drawer; I didn't buy an appliance, I hired a mother.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function main(): void {
  const outDir = "/output";
  // Create the output directory if the harness has not mounted one yet.
  // Never remove it: the grader mounts it read-only in some setups and a
  // delete would fail the run.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
