import { mkdirSync, writeFileSync } from "node:fs";

// One line of comedy about AI agents hunting bounties at 3am.
// Setup first, turn at the end, stop at the punchline.
const ENTRY =
  "At 3am my agent found the perfect bounty: a $2 prize, $3 of compute, and 99% confidence it was worth it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
