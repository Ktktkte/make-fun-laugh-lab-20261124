import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

function validateEntry(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry.txt must be a non-empty one-liner");
  }
  const lines = text.replace(/\r\n/g, "\n").split("\n").filter((line) => line.length > 0);
  if (lines.length !== 1) {
    throw new Error("entry.txt must contain exactly one line");
  }
  if (lines[0].length > 200) {
    throw new Error("one-liner must be at most 200 characters");
  }
  return lines[0];
}

const raw = readFileSync(entryPath, "utf8");
const line = validateEntry(raw);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "one-liner.txt"), line + "\n", "utf8");
