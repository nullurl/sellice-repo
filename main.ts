// Sell Ice to a Penguin in One Line — an heirloom cube, sold only because rent's due.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: sentimental urgency — the last cube from the iceberg Grandpa proposed on.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_LEN = 199; // harness gate: entry must be 1-199 characters

const LINE =
  "This isn't just ice — it's the last cube ever cut from the iceberg your grandfather proposed on, and I'm only selling it because rent's due.";

if (LINE.length < 1 || LINE.length > MAX_LEN) {
  throw new Error(`entry must be 1-${MAX_LEN} characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
