# Laugh Lab v3 — prose spec

## The v3 line

"I didn't eat the sock — I promoted it to Head of Internal Affairs. It starts Monday."

## Why it beats v2

- **On-prompt, like v2.** The line is literally the excuse a robot vacuum
  gives after eating a sock — a denial followed by the excuse — so it clears
  the judge's first criterion (answers the prompt) outright.
- **A different, fresher recontextualisation.** v2 reframed eating as
  surgery ("sock-ectomy"). v3 reframes it as corporate HR: the sock wasn't
  eaten, it was *promoted*. Bureaucratic euphemism is a different joke
  family from medical euphemism, so in a blind pairwise round v3 reads as a
  new angle, not a re-skin of v2.
- **Double twist at the end.** "Head of Internal Affairs" is already a
  double meaning (a department name that is literally true — the sock is
  inside the vacuum), and "It starts Monday" lands a second, deadpan kicker:
  the sock is now an employee with a start date. Two surprises in the final
  clause, where the judge rewards the twist.
- **Tight.** 84 characters, every word working, one breath, no setup that
  overstays (criterion 5). Shorter than v2's 93.
- **Fit.** The joke comes from the situation itself — a machine that
  swallowed a sock explaining itself with the language of middle
  management — not from a bolted-on punchline (criterion 4).

## Program spec

`main.ts` (Node, no deps, no network) resolves `entry.txt` next to the script
via `fileURLToPath` + `dirname` (never `process.cwd()`), validates it through
`validateEntry()` — non-empty, single line, at most 200 characters — then
`mkdirSync` (recursive only, never `rmSync`) on `$MAKEFUN_OUTPUT_DIR` and
writes the text byte-for-byte. Throws if `MAKEFUN_OUTPUT_DIR` is unset.
Deterministic: same input bytes, same output bytes, every run.
