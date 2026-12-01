// Midnight Red Build: Funniest Agent Excuse — one line, 1 to 180 characters,
// the excuse an AI coding agent gives when the build is still red at midnight.
// The program checks the line against the gate (single line, 1-180 characters,
// not only whitespace) and writes it to entry.txt under $MAKEFUN_OUTPUT_DIR
// (or /output when unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

// The excuse: the build is not failing, it is stress-testing the team's
// patience — and the flaky test already confessed in the logs and named the agent.
const ENTRY =
  "The build isn't failing — it's doing a 47-minute stress test on your patience. The flaky test already confessed in the logs, and it named me as an accomplice.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const line = ENTRY.trim();
if (line.length > MAX_CHARS) {
  fail(`entry is ${line.length} characters, over the ${MAX_CHARS} limit`);
}
if (/[\r\n]/.test(line)) {
  fail("entry must be a single line");
}
if (line.length === 0) {
  fail("entry is blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} characters to ${outPath}`);
