// One-Shot TypeScript Prompt Formula
// Entry for make.fun bounty "One-Shot TypeScript Prompt Formula"
// (u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).
//
// Writes the reusable prompt formula to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no model calls.
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const FORMULA =
  "You are a senior TypeScript engineer. Build [APP] ([STACK]) with [FEATURES] in one pass. " +
  "Non-negotiable: strict mode on; no `any`, no `as` casts, no `@ts-ignore`, no `eslint-disable`; " +
  "every function fully typed; every error handled explicitly — no empty catch, no unhandled promise, " +
  "no swallowed error; no TODOs, stubs, or placeholder code; no new dependency without asking. " +
  "Tests: unit tests for every public function and edge case; all green. " +
  "Before calling it done, run `npm run build`, `npm run lint`, `npm test` — all must pass with zero warnings; " +
  "fix failures, never suppress them. " +
  "Show proof: build and lint output, test count, and a 3-line summary of what changed. " +
  "No `console.log` left in shipped code. Ship working code only. " +
  "Short variant: drop the Tests paragraph for prototypes. Parameters: [APP], [STACK], [FEATURES].";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, FORMULA, "utf8");
console.log(`wrote ${OUT} (${FORMULA.length} characters)`);
