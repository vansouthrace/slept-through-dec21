// Excuse for sleeping straight through the alarm, one short line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised with a 3am timestamp: the believable detail sells the excuse. Limit: 140.
const line =
  "My phone died at 4% at 3am because I fell asleep watching a video titled 'How to Fix Your Sleep Schedule.'";
if (line.length > 140) throw new Error(`entry too long: ${line.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
