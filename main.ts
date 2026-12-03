// Wallet Horoscopes for Next Week — make.fun entry (program/v1, Node 22).
// Writes one horoscope line (at most 20 words, 1-140 chars, single line)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Thursday, your forgotten 2019 altcoin pumps 40% while you sleep, then dumps the minute your alarm rings.";

const words = LINE.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`Entry is ${words.length} words, over the 20-word limit`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("Entry must not start or end with whitespace");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Entry is ${LINE.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(
  `Wrote ${LINE.length} chars, ${words.length} words to ${join(outDir, "entry.txt")}`,
);
