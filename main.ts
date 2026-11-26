// Funniest Cat Voicemail Greeting — program/v1 entry.
// Writes one greeting line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// All paths resolve relative to this script file, never process.cwd().
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Script-dir anchor: every path in this entry is resolved from here.
const HERE = dirname(fileURLToPath(import.meta.url));
void HERE;

// The greeting: one line, 113 characters (cap is 120).
const GREETING =
  "You've reached Miso, CEO of this house. I'm busy napping in your clean laundry. Leave a message - I'll ignore it.";

// Competition cap: /output/entry.txt must be UTF-8 text of 1-120 chars,
// not only whitespace. Validate before writing so a bad line never ships.
const MAX_CHARS = 120;

function writeGreeting(outDir: string): void {
  if (GREETING.length < 1 || GREETING.length > MAX_CHARS) {
    throw new Error(
      `greeting is ${GREETING.length} chars, cap is ${MAX_CHARS}`,
    );
  }
  if (!GREETING.trim()) {
    throw new Error("greeting is only whitespace");
  }
  if (GREETING.includes("\n")) {
    throw new Error("greeting must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), GREETING + "\n", "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
writeGreeting(outDir);
