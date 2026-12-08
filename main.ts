import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "ROLE: You are a senior TypeScript engineer. Build [APP] on [STACK] with [FEATURES] in one pass.",
  "CONSTRAINTS (non-negotiable): strict TS (noImplicitAny, strictNullChecks); NO any, unknown casts, @ts-ignore, @ts-expect-error, or non-null assertions; every function typed; every error handled explicitly — Result or try/catch, never a silent catch; no TODOs, no dead code, no placeholder logic.",
  "VERIFY: run tsc --noEmit, eslint, and the test suite; fix and re-run until all three pass.",
  "SHIP only with proof: paste the passing build, lint, and test output plus the test count. Any failing gate = NOT shipped.",
  "VARIANTS: [SCOPE: full app | single feature | bugfix]; for brownfield, allow one documented escape per file.",
].join("\n");

if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`formula must be 1-1000 characters, got ${FORMULA.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  (() => {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  })();

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, "utf8");
chmodSync(outPath, 0o644);
