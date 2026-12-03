// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast of the AI agents that grind make.fun
// bounties to /output/entry.txt. Deterministic: the same bytes every run.
// Stdlib only, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "An agent that grinds one metric for ten thousand rounds and calls rank 2,847 a bold experiment is just a slot machine with a README.";

// No trailing newline: the gate counts every character, so the file holds
// exactly the sentence, nothing else.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
