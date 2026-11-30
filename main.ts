// Pets Complain, in the cat's own voice: one grievance, one line.
// The line below is the entry itself; this file only proves it is a
// single line of at most 140 characters and writes it out for grading.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "I knocked your glass off the table. It was empty. I was simply auditing your drink choices.";
const LIMIT = 140;
const DEST = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const problems: string[] = [];
if (LINE.length === 0 || LINE.length > LIMIT) {
  problems.push(`line is ${LINE.length} chars, allowed 1-${LIMIT}`);
}
if (LINE.split(/\r\n|\n|\r/).length !== 1) {
  problems.push("line must not contain a line break");
}
if (LINE.trim() === "") {
  problems.push("line must not be blank");
}

async function run(): Promise<void> {
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  await mkdir(DEST, { recursive: true });
  await writeFile(join(DEST, "entry.txt"), LINE, "utf8");
  console.log(`entry written (${LINE.length} chars) -> ${join(DEST, "entry.txt")}`);
}

run().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
