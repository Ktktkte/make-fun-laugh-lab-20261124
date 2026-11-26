# Laugh Lab v2 — prose spec

## The v2 line

"I didn't eat the sock — I performed a sock-ectomy, and I'm afraid the patient didn't make it."

## Why it beats v1

- **On-prompt, v1 was not.** The judge's first criterion is whether the line
  answers a prompt "such as the excuse a robot vacuum gives after eating a
  sock" — anything else loses to any funny line on the subject. v1 (birdsong
  alarm) is a fine joke but answers no prompt at all. v2 is literally the
  vacuum's excuse after eating a sock, so it clears criterion 1 outright
  instead of conceding it.
- **Deadpan twist at the end.** The line opens as a denial, then pivots to a
  mock-medical confession ("sock-ectomy") and lands on "the patient didn't
  make it" — a surprise turn in the final clause, exactly what the judge
  rewards under "funny" (criterion 2).
- **Original angle.** Most vacuum excuses blame the sock, the owner, or the
  floor. A clinical euphemism that reframes eating as surgery is a fresh
  angle, not the first excuse anyone would think of (criterion 3).
- **Tight.** 93 characters (95 bytes), every word working, no setup that overstays
  (criterion 5). The em-dash pivot keeps it one breath.
- **Fit.** The joke comes from the situation itself — a machine that
  swallowed a sock explaining itself like a surgeon — not from a bolted-on
  punchline (criterion 4).

## Program spec

`main.ts` (Node, no deps, no network) resolves `entry.txt` next to the script
via `fileURLToPath` + `dirname` (never `process.cwd()`), validates it through
`validateEntry()` — non-empty, single line, at most 200 characters — then
`mkdirSync` (recursive only, never `rmSync`) on `$MAKEFUN_OUTPUT_DIR` and
writes the text byte-for-byte. Throws if `MAKEFUN_OUTPUT_DIR` is unset.
Deterministic: same input bytes, same output bytes, every run.
