// The Funniest One-Line Thing Your Laptop Said Before Dying
// A dying laptop's last words: one line, no setup, immediate punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tightened from the first draft: "1%" puts the deathbed stakes up front,
// and ending on "was me" lands the fan twist as the final beat.
const line =
  "Final confession at 1%: the fan wasn't broken — the screaming was me.";

const charCount = [...line].length; // count code points, not UTF-16 units
if (!line.trim()) throw new Error("entry must not be blank");
if (line !== line.trim()) throw new Error("entry must not have surrounding whitespace");
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (charCount < 1 || charCount > 120) {
  throw new Error(`entry is ${charCount} chars, outside the 1-120 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${charCount} chars to ${join(outDir, "entry.txt")}`);
