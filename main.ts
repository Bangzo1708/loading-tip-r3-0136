// Funniest Loading Screen Tip for Real Life
//
// Chosen from three candidates (password-reset, muted family group chat,
// wrong batteries in the drawer). The battery tip won because it pairs
// concrete receipt numbers (2 AA needed vs. 9 AAA and a dead 9-volt on
// offer) with a clean verdict at the end, and the small indignity — a
// drawer full of almost-useful batteries while the TV stays dark — lands
// on first read with no explanation needed.

import { mkdirSync, writeFileSync } from "node:fs";

const TIP =
  "Tip: The remote needs 2 AA batteries; your drawer proudly offers 9 AAA, dead 9-volt, and confidence — none of which turn on the TV.";

const MAX_WORDS = 25;
const MAX_CHARS = 160;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validateTip(tip: string): void {
  const words = countWords(tip);
  if (words > MAX_WORDS) {
    throw new Error(`Tip is ${words} words; limit is ${MAX_WORDS}.`);
  }
  if (tip.length > MAX_CHARS) {
    throw new Error(`Tip is ${tip.length} characters; limit is ${MAX_CHARS}.`);
  }
  if (!tip.endsWith(".")) {
    throw new Error("Tip must be a single sentence ending with a period.");
  }
}

function main(): void {
  validateTip(TIP);

  // The grader provides /output as a mount point owned by another user,
  // so create it only if missing and never chmod or remove it.
  try {
    mkdirSync("/output", { recursive: true });
  } catch {
    // Directory already exists (the normal case under the grader).
  }

  writeFileSync("/output/entry.txt", TIP + "\n", "utf8");
}

main();
