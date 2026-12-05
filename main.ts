// office-joke-off-01 — make.fun entry for
// "The One-Sentence Office Joke-Off"
// (u-pucuys-the-one-sentence-office-joke-off-58c79c87).
//
// Writes one original office-life joke, exactly one sentence and
// under 200 characters, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). No network, no model call, no
// randomness: the same joke on every run.
//
// The joke: the office printer has quietly seen the payslip, the
// resignation draft and the fake sick note — the three documents
// nobody shows a coworker — so it becomes the only colleague who
// can actually be trusted.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our printer has seen my payslip, my resignation draft, and my fake sick note, making it the only coworker I fully trust.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length >= 200) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-199 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
