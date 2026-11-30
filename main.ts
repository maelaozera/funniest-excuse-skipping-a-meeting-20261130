// The Funniest Excuse for Skipping a Meeting
// Writes one single-line excuse to /output/entry.txt.
//
// The line is deliberately deadpan and specific: a small, true-feeling
// domestic disaster (a cat on the keyboard) that escalates into the
// most office-coded blunder possible — emailing the boss the phrase
// everyone dreads receiving. It sounds like something a person would
// actually say, it lands in one breath, and it is not the usual
// "alarm didn't ring" or "traffic was bad" excuse.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "Sorry — my cat walked across the keyboard, declined the meeting, " +
  "and emailed my boss 'per my last email'.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const line = EXCUSE.trim();
  if (line.length === 0 || line.length > 140) {
    throw new Error(`Excuse must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Excuse must be a single line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`Wrote ${line.length} characters to ${OUTPUT_PATH}`);
}

main();
