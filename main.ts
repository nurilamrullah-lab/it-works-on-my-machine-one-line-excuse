import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the excuse that comes right after "it works on my machine".
const LINE =
  "It works on my machine, which is fair — my machine has never once had a user click the button twice at 3 a.m. in front of the client.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Revision: read the file back and confirm it matches the entry exactly.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from the entry line");
}

console.log(`wrote ${LINE.length} characters to ${outFile}`);
