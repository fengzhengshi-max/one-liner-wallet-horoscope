// one-liner-wallet-horoscope: a one-line horoscope forecasting the week ahead
// for a crypto wallet. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, 20 words or fewer, no more than 140 characters.
const LINE =
  "Mercury enters your wallet this week: expect sudden dips, mysterious gas fees, and a moon that keeps rescheduling.";

// The gate wants 20 words or fewer and 1 to 140 characters: refuse an invalid entry.
const words = LINE.trim().split(/\s+/);
if (LINE.length > 140 || words.length > 20 || LINE.trim().length === 0) {
  throw new Error(`Entry must be <=20 words and 1-140 characters, got ${words.length} words, ${LINE.length} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
