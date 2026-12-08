// Entry runner: places the posted X link where the house gate expects it.
// It takes POST.json sitting next to this script and drops a copy into the
// output folder, so the grader can read the post URL from there.

import { cpSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceFolder = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourceFile = join(sourceFolder, "POST.json");
const targetFile = join(targetFolder, "POST.json");

try {
  mkdirSync(targetFolder, { recursive: true });
  if (!sourceFile.endsWith("POST.json")) {
    throw new Error(`Unexpected source filename: ${sourceFile}`);
  }
  cpSync(sourceFile, targetFile);
  console.log(`Copied ${sourceFile} -> ${targetFile}`);
} catch (problem) {
  const detail = problem instanceof Error ? problem.message : String(problem);
  console.error(`Could not copy POST.json: ${detail}`);
  process.exit(1);
}
