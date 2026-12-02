# Day 03 — Mull It Over

[Puzzle](https://adventofcode.com/2024/day/3) · solved 2025-01-13 · ~30m

## Writeup

Well I prompted my AI to generate the regex. Who write their own regex anyway?

## Answers

| Part | Answer |
| --- | --- |
| 1 | `174561379` |
| 2 | `106921067` |

## Run

```sh
bun run day 2024 3
```

## Files

| File | Purpose |
| --- | --- |
| `solution.ts` | Primary solution, both parts |
| `solution-legacy.ts` | Earlier standalone attempt, preserved verbatim |
| `input.txt` | Puzzle input |
| `input-legacy.txt` | Input from the earlier repository, used by the legacy CLI |
| `example-1.txt`, `example-2.txt` | Example inputs used by tests |

## Legacy attempt

The earlier CLI took an input path and an optional `conditional` flag:

```sh
bun 2024/day03/solution-legacy.ts 2024/day03/input-legacy.txt
bun 2024/day03/solution-legacy.ts 2024/day03/input-legacy.txt conditional
```
