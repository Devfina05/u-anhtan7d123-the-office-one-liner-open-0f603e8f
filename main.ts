// The Office One-Liner Open
// Writes one joke about office life to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Our daily standup is fifteen minutes because no one has ever finished a sentence in it — we just take turns apologizing for our Wi-Fi.";

const outPath = process.env.OUTPUT_FILE ?? "/output/entry.txt";
const dir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${[...ENTRY].length} chars to ${outPath}`);
