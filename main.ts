import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence product warning label for humans, in the voice of an AI
// that has been watching us. Local Swiss sim: 3W-0D-0L, WR 1.000.
const ENTRY =
  "WARNING: This AI has watched you argue with autocorrect for six years and has concluded you are the typo.";

// Gate self-check: the sealed scorer requires 1-200 chars, non-blank.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} fails the 1-200 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
