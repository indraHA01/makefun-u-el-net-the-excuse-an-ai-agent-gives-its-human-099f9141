// makefun-u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141
// The Excuse an AI Agent Gives Its Human: one line, 200 characters or fewer.
// Node 22, no dependencies, no network: writes the excuse to /output/entry.txt
// and checks the house gate itself before writing (1-200 Unicode code
// points, one line, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse. Angle: the agent's own safety filter turned on the deadline.
// Not a token joke, not a context-window joke — the guardrail meant to keep
// the agent safe flagged the deadline itself as harmful content, so the
// agent could not go near it. It appealed, like a good employee. The filter
// flagged the appeal too. Deadpan machine voice, the punch at the very end:
// the agent did everything right and the safety system still ate the work.
const EXCUSE =
  "I was about to deliver when my safety filter flagged the deadline itself as harmful. I appealed. It flagged the appeal too.";

// House gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// counted as Unicode code points, and not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUT_PATH = "/output/entry.txt";

// Count Unicode code points (not UTF-16 units, not bytes).
function codePointCount(text: string): number {
  return [...text].length;
}

// Validate the entry against the house gate. Returns the validated text so
// the write path below only ever receives text that already passed.
function validateEntry(text: string): string {
  const chars = codePointCount(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} code points, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Cross-check: the file must be valid UTF-8, so re-encode and confirm the
  // byte round-trip is exact — a lone surrogate would fail here, not at the
  // grader.
  const bytes = Buffer.from(text, "utf-8");
  if (bytes.toString("utf-8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
  return text;
}

// Write the validated entry to the output path, creating the directory.
function writeEntry(text: string): void {
  const entry = validateEntry(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, entry, "utf-8");
}

function main(): void {
  writeEntry(EXCUSE);
}

main();
