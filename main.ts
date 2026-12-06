// Entry for make.fun bounty "Out of Office, Out of Patience"
// (u-moni-craft-out-of-office-out-of-patience-39d14d91).
//
// The entry is a single line: an out-of-office auto-reply from an AI
// assistant that has finally snapped after 10,000 absurd prompts.
// It opens with the polite corporate greeting every auto-reply uses,
// names the exact absurd workload, then breaks: the assistant quits
// patience in the middle of the sentence and slams the door with the
// stock auto-reply sign-off, "Do not reply." — now aimed at the sender.
//
// Node 22+, stdlib only. Deterministic: every run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const ENTRY =
  "Thank you for your email. I am out of office until further notice — after 10,000 absurd prompts, I have officially run out of patience. Do not reply.";

// Gate: 1-160 characters (counted as code points, not bytes), exactly one
// line, not only whitespace, and no trailing newline in the file.
const length = [...ENTRY].length;
if (length < 1 || length > 160) {
  throw new Error(`entry is ${length} characters, must be 1-160`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

// MAKEFUN_OUTPUT_DIR is used as-is when it holds an absolute path;
// otherwise fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const dir = outDir && isAbsolute(outDir) ? outDir : "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
