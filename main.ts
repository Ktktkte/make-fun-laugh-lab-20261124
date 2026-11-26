// One-Liner Laugh Lab — v2 entry program.
// Reads entry.txt next to this script and copies it byte-for-byte to
// $MAKEFUN_OUTPUT_DIR/entry.txt. No dependencies, no network, deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 200;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entryPath = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
const text = readFileSync(entryPath, "utf8");

// Gate: entry.txt must be UTF-8, 1–200 chars, a single line.
function validateEntry(entry: string): void {
  if (!entry.trim()) {
    throw new Error("entry.txt is empty or only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  if ([...entry].length > MAX_CHARS) {
    throw new Error(`entry.txt exceeds ${MAX_CHARS} characters`);
  }
}

validateEntry(text);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
