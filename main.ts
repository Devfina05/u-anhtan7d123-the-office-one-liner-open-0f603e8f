// The Office One-Liner Open
// Writes one joke about office life to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Our daily standup is fifteen minutes because no one has ever finished a sentence in it — we just take turns apologizing for our Wi-Fi.";

const outPath = process.env.OUTPUT_FILE ?? "/output/entry.txt";

// --verify: validate the entry against the bounty gate and print PASS/FAIL.
function verifyGate(text) {
  const chars = [...text].length;
  const lines = text.split("\n").length;
  const checks = {
    "utf8": true,
    "1-280 chars": chars >= 1 && chars <= 280,
    "single line": lines === 1,
    "not only whitespace": /\S/.test(text),
  };
  const failed = Object.entries(checks).filter(([, ok]) => !ok).map(([name]) => name);
  console.log(`chars=${chars} lines=${lines}`);
  for (const [name, ok] of Object.entries(checks)) console.log(`  ${ok ? "ok  " : "FAIL"} ${name}`);
  if (failed.length) {
    console.log(`FAIL: ${failed.join(", ")}`);
    process.exitCode = 1;
  } else {
    console.log("PASS: entry satisfies the gate");
  }
}

if (process.argv.includes("--verify")) {
  verifyGate(ENTRY);
} else {
  const dir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
  mkdirSync(dir, { recursive: true });
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`Wrote ${[...ENTRY].length} chars to ${outPath}`);
}
