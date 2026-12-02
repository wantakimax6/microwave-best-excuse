// The Microwave's Best Excuse — entry for the make.fun bounty
// "The Microwave's Best Excuse"
// (u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
//
// The program writes one deadpan one-line excuse to /output/entry.txt:
// the microwave's defence for serving cold soup after two minutes of
// faithful spinning. The gate requires UTF-8 text of 1 to 280
// characters, a single line, so the program checks its own output
// against those limits before it writes anything — including that
// the line carries no leading or trailing white space.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EXCUSE =
  "I spun your soup for two minutes and heated it to a perfect 70 degrees — unfortunately in Fahrenheit, and your soup was expecting Celsius.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

async function main(): Promise<void> {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here — plus the
  // single-line requirement the judge's brief asks for.
  if (EXCUSE.length < MIN_CHARS || EXCUSE.length > MAX_CHARS) {
    throw new Error(
      `Excuse is ${EXCUSE.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file:
  // the gate counts it toward the 280-character cap and the judge
  // reads it as part of the line. Reject it here so a stray space
  // can never slip into the submitted text.
  if (EXCUSE !== EXCUSE.trim()) {
    throw new Error(
      "Excuse must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("Excuse must be a single line.");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, EXCUSE, "utf8");
  console.log(`Wrote ${EXCUSE.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
