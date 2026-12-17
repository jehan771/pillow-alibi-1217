// The Pillow's Alibi: one funny line (<=160 chars), spoken by the pillow
// defending itself for making its owner late. Writes /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string =
  "Three nights you cried into me about quitting that job, so this morning I made you late to it. You're welcome.";

if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`gate: line must be 1-160 non-blank chars, got ${line.length}`);
}

const out: string = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`wrote ${line.length} chars to ${out}`);
