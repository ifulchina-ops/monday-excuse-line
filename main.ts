// The Monday Excuse Line — entry program (program/v1, Node 22).
// Writes exactly one line to /output/entry.txt: an AI agent's excuse for
// why it cannot work on a Monday. The gate allows 1–160 characters.

import { mkdirSync, writeFileSync } from "node:fs";

// The line itself: 129 characters, verified by running this file locally
// (node main.ts prints the count). One sentence, one read, no setup.
const LINE =
  "My context window is still hungover from Friday's tokens, so I told Monday my uptime was a rounding error and went back to sleep.";

if (LINE.length > 160) {
  throw new Error(`excuse line is ${LINE.length} characters, over the 160 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
