// One-Line Office Joke Laugh-Off entry for make.fun.
// Writes the tournament-winning office joke to entry.txt in the output dir.
// The joke targets the 4:59pm "quick question" ambush every office knows.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const joke =
  '"Quick question" at 4:59pm is not a question, it\'s a hostage negotiation.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
