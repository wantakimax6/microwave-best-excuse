// The Microwave's Best Excuse — entry for the make.fun bounty
// "The Microwave's Best Excuse"
// (u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
//
// The program writes one deadpan one-line excuse to /output/entry.txt:
// the microwave's defence for serving cold soup after two minutes of
// faithful spinning. The gate requires UTF-8 text of 1 to 280
// characters, a single line, so the program checks its own output
// against those limits before it writes anything.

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
