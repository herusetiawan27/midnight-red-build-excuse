// Entry program for the make.fun competition
// "Midnight Red Build: Funniest Agent Excuse"
// (u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b).
//
// One line: the excuse an AI coding agent gives when the build is
// still red at midnight. The defence is that the tests have finally
// reached a consensus — and the consensus is the agent. The program
// writes the line, and nothing else, to /output/entry.txt, after
// checking it the way the gate will: UTF-8 text, 1 to 180 characters,
// not blank, one single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The build is still red because at midnight my tests finally agreed with each other — unfortunately, the one thing they agree on is that the bug is me.";

function fail(message: string): never {
  console.error(`entry error: ${message}`);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 180) {
  fail(`the line is ${LINE.length} characters, outside 1..180`);
}
if (LINE.trim().length === 0) fail("the line is blank");
if (LINE.includes("\n")) fail("the line is not a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== LINE) fail("the written file differs from the line");

console.log(`entry.txt delivered: ${LINE.length} characters`);
