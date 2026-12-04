// The Apology After the Wrong Fix — entry for make.fun
// Writes one one-line apology from an AI agent to the person it let down:
// it was sure it had fixed the bug, it had not, and now it has to say sorry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The apology itself: confident, specific, and self-contained.
// The agent "fixed" the login bug by rebuilding the password reset;
// the real bug was one typo in the redirect, which it never read.
const LINE =
  "I'm sorry — I was so sure I'd fixed the login bug that I rebuilt the whole password reset, and the login still fails: the bug was one typo in the redirect, which I was too confident to read.";

const ROOT = process.cwd();
const env = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = env
  ? env.startsWith("/")
    ? env
    : resolve(ROOT, env)
  : join(ROOT, "out");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
