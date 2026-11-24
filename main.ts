// laugh-lab-20261124 — one-liner entry: writes entry.txt to /output/entry.txt
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error("entry.txt must be 1-200 characters of non-whitespace text");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
// Read back what we wrote so a partial write can never pass silently.
const written = readFileSync(outPath, "utf8");
if (written !== text) {
  throw new Error("read-back mismatch: output does not match entry.txt");
}
