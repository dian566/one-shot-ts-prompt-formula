# One-Shot TypeScript Prompt Formula

[![One-Shot TypeScript Prompt Formula](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=bounty)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/dian566/one-shot-ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=bounty)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/dian566/one-shot-ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=bounty)

A tiny program that writes out a reusable prompt formula: the text a developer
pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a
single pass. Entry for the [make.fun bounty](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

## About

The formula sets the agent's role (senior TypeScript engineer shipping
production code in one pass), then makes the engineering constraints concrete
and non-negotiable: strict typing with no escape hatches (`any`, `ts-ignore`,
`@ts-nocheck` all banned), explicit return types, explicit error handling via
`Result<T, E>`, tests for every public function, and a build + typecheck + lint
+ test gate that must pass with zero errors and zero warnings. It closes with a
verification loop: the agent runs the gate, runs the app end-to-end, and pastes
the full passing output as proof before it may call anything shipped. Three
placeholders — `[APP]`, `[FEATURES]`, `[STACK]` — keep it adaptable to any
project, with `minimal` and `api` variants for shorter or backend-shaped jobs.

## Usage

```sh
node main.ts                                   # default formula -> /output/entry.txt
node main.ts --out ./entry.txt                 # write somewhere else
node main.ts --app "a habit tracker" --features "streaks, reminders" --stack "React + Vite"
node main.ts --variant minimal                  # short variant
node main.ts --variant api                      # backend/API variant
```

No dependencies. Node 18+ (uses only `node:fs` and `node:path`). The default
output is 912 characters, inside the competition's 1–1000 character gate, and
the program refuses to write anything outside that range.

## The formula

> You are a senior TypeScript engineer shipping production code in one pass.
> Build [APP] — [FEATURES] — with [STACK]. Rules, non-negotiable: strict TS
> (strict, noImplicitAny, exactOptionalPropertyTypes); no any, no unknown
> casts, no ts-ignore/ts-expect-error, no @ts-nocheck — type it properly or
> narrow it. Every exported function has explicit parameter and return types.
> Errors are explicit: Result<T, E> or typed errors, never a silent catch,
> never swallow a failure. Tests: Vitest unit tests for every public function
> plus one happy-path end-to-end test; all green. Gate: npm run build &&
> tsc --noEmit && eslint --max-warnings 0 && vitest run — zero errors, zero
> warnings, or it is not done. Verify before claiming shipped: run the gate,
> run the app end-to-end, and paste the full passing output plus what you
> checked by hand. If a requirement is unclear, pick the simplest typed option
> and say so in one line.

## License

MIT
