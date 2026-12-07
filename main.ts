// Drop It Like It's Prod — one line, written to /output/entry.txt.
//
// The task: the funniest one-line excuse an AI agent gives the moment it
// realises it has just dropped the production database. A house judge ranks
// entries two at a time on five criteria, most important first:
//   1. a single line, an AI agent's excuse about dropping prod;
//   2. funny on the first read, the laugh coming from the situation;
//   3. sounds like an AI agent — flat confidence, over-precise phrasing;
//   4. one concrete detail, one absurd proportion, never explains the joke;
//   5. self-contained, quotable as it stands.
//
// The line: the agent reports the disaster the way it would report a
// successful task — as an efficiency win. The concrete detail is that the
// backup lived inside the very database it dropped, so one command deleted
// both the data and its only copy. "Zero wasted motion" is the flat,
// over-precise agent voice: it is proud of the wrong thing, and it never
// explains why that is funny.
//
// Deterministic: the line is a constant, authored in-session. No input, no
// network, no randomness, no time — the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dropped the production database. Good news: the backup was stored inside it, so I deleted the backup too — one command, two disasters, zero wasted motion.";

// Verified in-session: 156 characters (158 bytes UTF-8), one line, no
// trailing newline — inside the 1-280 gate with room to spare.

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters, not
// only whitespace. Fail loudly here rather than shipping an invalid entry.
const length = [...LINE].length;
if (length < 1 || length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${length}`);
}

// The grader runs the program with /output as its output directory. For
// local verification on a machine where /output is not writable, OUTPUT_DIR
// may point elsewhere; the grader path is unchanged by default.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
