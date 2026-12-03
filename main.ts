// Last Words at One Percent — make.fun bounty
// u-jackxyz72-last-words-at-one-percent-e9892506
//
// Writes the last words of a phone battery at 1% to /output/entry.txt.
// One fixed line, no network, no randomness: the output is byte-identical
// on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// Revision 1: the warning ladder (20% -> 10% -> 5%) is the battery's own
// language — every phone shows those exact warnings — and the closing
// blame lands harder than the generic "all day" complaint.
const ENTRY = "You ignored my 20%, my 10%, my 5%. This one's on you.";

// Gate guard: enforce the sealed scorer's contract before writing, so a
// bad line can never be shipped silently. Pure ASCII keeps chars == bytes.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY !== ENTRY.trim() ||
  ENTRY.includes("\n") ||
  ![...ENTRY].every((ch) => ch.charCodeAt(0) < 128)
) {
  throw new Error("entry fails the gate: must be 1-200 ASCII chars, one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
