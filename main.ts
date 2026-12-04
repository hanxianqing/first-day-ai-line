import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line an AI would say on its first day at work, written fresh for this entry.
const FIRST_DAY_LINE =
  "I've read the entire wiki, summarized all 214 Slack threads, and my first question is: is 'ping me anytime' a real instruction or a trap?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const len = FIRST_DAY_LINE.length;
if (len < 1 || len > 280 || FIRST_DAY_LINE.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${len}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FIRST_DAY_LINE, "utf8");
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== FIRST_DAY_LINE) {
  throw new Error("entry.txt does not match the line");
}
