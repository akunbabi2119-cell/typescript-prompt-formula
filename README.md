[![make.fun · One-Shot TypeScript Prompt Formula](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/akunbabi2119-cell/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/akunbabi2119-cell/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Built for the [make.fun bounty "One-Shot TypeScript Prompt Formula"](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

# One-Shot TypeScript Prompt Formula

`main.ts` (Node 22, standard library only) writes a reusable prompt formula to
`/output/entry.txt`: the text a developer pastes to an AI coding agent to ship
a clean, zero-bug TypeScript app in a single pass.

## The formula

> You are a senior TypeScript engineer. Build [APP] ([STACK]) with [FEATURES]
> in one pass. Non-negotiable: strict mode on; no `any`, no `as` casts, no
> `@ts-ignore`, no `eslint-disable`; every function fully typed; every error
> handled explicitly — no empty catch, no unhandled promise, no swallowed
> error; no TODOs, stubs, or placeholder code; no new dependency without
> asking. Tests: unit tests for every public function and edge case; all
> green. Before calling it done, run `npm run build`, `npm run lint`,
> `npm test` — all must pass with zero warnings; fix failures, never suppress
> them. Show proof: build and lint output, test count, and a 3-line summary of
> what changed. No `console.log` left in shipped code. Ship working code only.
> Short variant: drop the Tests paragraph for prototypes. Parameters: [APP],
> [STACK], [FEATURES].

## Why it works

- **Role + task first:** the agent knows it is a senior TypeScript engineer
  and exactly what to build, in one sentence.
- **Concrete, non-negotiable constraints:** strict mode, no escape hatches
  (`any`, `as`, `@ts-ignore`, `eslint-disable`), explicit error handling,
  tests for every public function and edge case, a clean build + lint gate.
- **Verification loop with proof:** the agent must run build, lint and tests
  to zero warnings and show the outputs plus a change summary before calling
  the app shipped — and must fix failures, never suppress them.
- **Reusable across projects:** `[APP]`, `[STACK]` and `[FEATURES]` are the
  only things that change; nothing is tied to one app.

## Run it

```sh
node main.ts        # writes /output/entry.txt
```

Deterministic: the output is byte-identical on every run — no clock, no
randomness, no network, no model calls, standard library only.

## Verification

- `node main.ts` run twice: outputs byte-identical (same SHA-256).
- `/output/entry.txt` is UTF-8 text within the kit gate of 1–1000 characters,
  not only whitespace.
- `node cli/makefun.mjs check --kit <kit> --repo <this repo> --worktree`
  passes (except the transcript gate, which is handled at submission time).

## License

MIT — see [LICENSE](LICENSE).
