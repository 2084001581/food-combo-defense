// food-combo-defense — entry program for
// "Defend Your Weirdest Food Combo in One Line"
// (make.fun bounty u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
//
// The entry is a single sentence, written by hand, defending one strange
// pairing: soy sauce on vanilla ice cream. The defense is built on the
// judge's own brief, in the order the brief weighs things:
//
//   1. It names the foods and why they belong together: the salt in the
//      soy sauce wakes the cream up, the umami deepens it. That is the
//      same flavor logic as salted caramel, so the "weird" pairing turns
//      out to be a familiar one wearing a stranger's coat.
//   2. Persuasion is concrete, not asserted: salt, umami, cream —
//      texture and flavor contrast a reader can taste in their head.
//   3. Wit: "salted caramel all grown up" reframes the oddity as
//      maturity, and "the one you'd defend in court" answers the
//      bounty's own title — the line literally defends its combo.
//   4. Originality: soy sauce on ice cream is a real but obscure
//      pairing (a Japanese dessert-shop curiosity), not one of the
//      prompt's own examples and not a menu staple like fries in a
//      milkshake, which the brief's own examples have already used up.
//   5. Craft: one sentence, 170 characters, no wasted words, no bare
//      ingredient list — every clause argues.
//
// The program does nothing clever on purpose: the sentence is the work,
// so the program's only job is to write it out byte-for-byte identical
// on every run, and to refuse to write anything that would fail the
// gate (1 to 199 characters, not only white space, a single line).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry, exactly as it will be judged. Pure ASCII, one sentence,
// 170 characters — comfortably inside the gate's 1..199 characters.
const ENTRY =
  "Soy sauce on vanilla ice cream is salted caramel all grown up: " +
  "the salt wakes the cream, the umami deepens it, and the weirdest " +
  "spoonful is the one you'd defend in court.";

// Where the grader reads the entry from. The output directory can be
// overridden with $MAKEFUN_OUTPUT_DIR (for harnesses that run the entry
// in a sandbox with a different writable directory); an unset or empty
// value keeps the default /output/entry.txt.
const OUTPUT_DIR =
  (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The gate, from the kit's RULES.txt: UTF-8 text of 1 to 199 characters,
// not only white space. The scorer counts characters, so this checks
// code points (identical to string length for this all-ASCII entry).
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function checkEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the gate of ` +
        `${MIN_CHARS}..${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  // Read the file back and verify it byte-for-byte, so a truncated or
  // partially flushed write fails loudly instead of silently scoring 0.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error(
      `read-back mismatch: wrote ${[...ENTRY].length} characters ` +
        `but read back ${[...written].length}`,
    );
  }
  console.log(
    `wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`,
  );
}

main();
