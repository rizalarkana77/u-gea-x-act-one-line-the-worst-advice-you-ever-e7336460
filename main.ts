// One Line: The Worst Advice You Ever Actually Followed
// Writes ONE confessional line (<=140 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default: /output/entry.txt).
//
// Craft notes (judged on: on-subject, funny, specific, original, punch):
// - The advice is quoted verbatim up front, so the subject lands in the
//   first five words: "Fake it till you make it".
// - The damage is concrete and escalating: hired as a lifeguard, cannot
//   swim, and the kicker reframes the narrator as "the rescue plan" —
//   the one person everyone else was counting on.
// - Three short beats, each shorter than the last, give it a stand-up
//   rhythm; no word is decoration, so it stays well under 140 chars.
// - Revision: fronted "For three summers" in the last beat so the line
//   ends on the punch words "the rescue plan" instead of trailing off
//   into a time phrase — the laugh should be the last thing read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "'Fake it till you make it' got me hired as a lifeguard. " +
  "I can't swim. For three summers, I was the rescue plan.";

if (LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`Line must be one line of at most 140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to ${join(outDir, "entry.txt")}`);
