// The 5 A.M. Alarm Clock Text-Off — tier-check entry writer.
// Writes one alarm-clock text to entry.txt. No deps, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The twist: the alarm was never the owner's. It belongs to Dan, who moved
// out in 2021, so years of obedient 5 a.m. waking were training for Dan's
// marathon — and the owner, not Dan, is bib 214 on Sunday.
const ENTRY =
  "Morning! I'm Dan's 5 a.m. alarm; he moved out in 2021. His marathon is Sunday, you're bib 214, and he sends his thanks.";

function guard(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

guard(ENTRY);
// Gate counts characters; fail loudly if UTF-8 encoding ever drifts from
// the plain-ASCII line this campaign was funnelled with.
if (Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length) {
  throw new Error("entry must stay plain ASCII for this campaign");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
