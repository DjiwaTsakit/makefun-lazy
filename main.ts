// The Funniest Lazy One-Liner.
// Deterministic: no network, no clock, no randomness.
// Writes one line (<=200 chars) to /output/entry.txt.
//
// Why this line: laziness as a purchase decision, not a feeling. The
// standing desk is the most earnest self-improvement buy there is, and the
// taller chair cancels it in one move — the laziest possible response to
// your own good intentions, executed with a credit card. Two purchases,
// zero standing, and the joke needs no setup because everyone already
// knows someone who did exactly this.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I bought a standing desk, then immediately bought a taller chair.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
