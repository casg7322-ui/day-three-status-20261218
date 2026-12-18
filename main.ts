// Day-three status update: one deadpan line, written only to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Refined for economy: semicolon pivot, present tense, twist kept in the final clause.
const line =
  "Day three: I finished yesterday; today I'm making it look like three days of work so the estimate looks honest.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${line.length}`);
}
if (line.includes("\n") || !line.endsWith(".") || line.slice(0, -1).includes(".")) {
  throw new Error("line must be a single sentence on a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
