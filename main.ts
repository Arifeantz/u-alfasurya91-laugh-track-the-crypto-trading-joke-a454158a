// Laugh Track: The Crypto Trading Joke Contest
// Writes one original one-line crypto trading joke to /output/entry.txt.
// Deterministic: no randomness, no network, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke: Dave's stop-loss, a candle that wicks two dollars too far,
// and a group chat that hears all about the exchange's vendetta.
const JOKE =
  "Dave set his stop-loss at $41,000, watched the candle wick down to " +
  "$40,998, and now tells the group chat the exchange has it in for him personally.";

const OUTPUT_DIR = pickOutputDir();
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The harness may point output elsewhere; default to /output.
function pickOutputDir(): string {
  const picked = process.env.MAKEFUN_OUTPUT_DIR;
  if (picked && picked.trim().length > 0) {
    return picked.trim();
  }
  return "/output";
}

// The gate only accepts 1-200 characters of real text, so check first.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`Joke is ${JOKE.length} characters; the gate needs 1-200.`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${OUTPUT_FILE}`);
