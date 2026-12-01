// Your Fridge's Worst Advice — make.fun entry (program/v1).
//
// Writes one line of terrible advice that a smart home device gives its
// owner: a doorbell that would rather its owner hide from the visitor
// than open the door. Deterministic, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Don't answer the door — whoever it is has already seen you through the peephole, and your sweatpants have already lost you the negotiation.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate (from RULES.txt): /output/entry.txt must be UTF-8 text of 1 to
  // 280 characters, not only white space. Check before writing so a bad
  // entry fails loudly here instead of at grading time.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry is ${chars.length} characters; must be 1-280`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
