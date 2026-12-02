import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Patch Notes for My Life — a brutally honest changelog line for the 3 a.m. wake-up.
const ENTRY =
  "v3.2.0: Fixed the 3 a.m. wake-up. It now fires at 2:47 a.m. instead. Status: will not fix.";

const MAX_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Read back and verify the file holds exactly the entry, byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry");
}
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
