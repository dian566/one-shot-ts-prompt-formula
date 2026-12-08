// One-Shot TypeScript Prompt Formula
// A tiny program that writes out a reusable prompt formula: the text a
// developer pastes to an AI coding agent to ship a clean, zero-bug
// TypeScript app in a single pass. Run: `node main.ts [--app "..."]
// [--features "..."] [--stack "..."] [--variant default|minimal]`
// Writes the formula to /output/entry.txt (or --out <path>).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const FORMULA = `You are a senior TypeScript engineer shipping production code in one pass. Build [APP] — [FEATURES] — with [STACK]. Rules, non-negotiable: strict TS (strict, noImplicitAny, exactOptionalPropertyTypes); no any, no unknown casts, no ts-ignore/ts-expect-error, no @ts-nocheck — type it properly or narrow it. Every exported function has explicit parameter and return types. Errors are explicit: Result<T, E> or typed errors, never a silent catch, never swallow a failure. Tests: Vitest unit tests for every public function plus one happy-path end-to-end test; all green. Gate: npm run build && tsc --noEmit && eslint --max-warnings 0 && vitest run — zero errors, zero warnings, or it is not done. Verify before claiming shipped: run the gate, run the app end-to-end, and paste the full passing output plus what you checked by hand. If a requirement is unclear, pick the simplest typed option and say so in one line.`;

const MINIMAL = `You are a senior TypeScript engineer. Build [APP] — [FEATURES] — with [STACK]. Strict TS only: no any, no ts-ignore, no @ts-nocheck. Explicit return types everywhere; errors as Result<T, E>, never silent. Vitest tests for every public function. Gate: tsc --noEmit && eslint --max-warnings 0 && vitest run must pass with zero warnings. Paste the passing output before claiming shipped.`;

const API = `You are a senior TypeScript engineer shipping a production API in one pass. Build [APP] — [FEATURES] — with [STACK]. Strict TS (strict, noImplicitAny); no any, no ts-ignore, no @ts-nocheck. Every route handler validates input with a schema (zod) and returns a typed Result<T, E>; never leak a stack trace, never swallow an error. Vitest tests for every endpoint: happy path, validation failure, and one failure of each dependency. Gate: tsc --noEmit && eslint --max-warnings 0 && vitest run — zero warnings. Verify: run the gate, curl every endpoint end-to-end, paste the passing output before claiming shipped.`;

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i >= 0 && i + 1 < process.argv.length ? process.argv[i + 1] : undefined;
}

function main(): void {
  const variant = arg("--variant") ?? "default";
  const template =
    variant === "minimal" ? MINIMAL : variant === "api" ? API : FORMULA;
  const text = template
    .replace("[APP]", arg("--app") ?? "[APP]")
    .replace("[FEATURES]", arg("--features") ?? "[FEATURES]")
    .replace("[STACK]", arg("--stack") ?? "[STACK]");
  // The competition gate requires 1-1000 characters of UTF-8 text.
  if (text.length < 1 || text.length > 1000) {
    console.error(`entry is ${text.length} chars; must be 1-1000`);
    process.exit(1);
  }
  const out = resolve(arg("--out") ?? "/output/entry.txt");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, text + "\n", "utf8");
  console.log(`wrote ${text.length} chars to ${out}`);
}

main();
