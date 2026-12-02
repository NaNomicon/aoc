# Day 02 — Red-Nosed Reports

[Puzzle](https://adventofcode.com/2024/day/2) · solved 2025-01-10 · ~1h30m

## Writeup

Brute forcing part 2, I'm not proud of it, but it's not that bad.

## Answers

| Part | Answer |
| --- | --- |
| 1 | `660` |
| 2 | `689` |

## Run

```sh
bun run day 2024 2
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

The earlier CLI took an input path and an optional `tolerate` flag:

```sh
bun 2024/day02/solution-legacy.ts 2024/day02/input-legacy.txt
bun 2024/day02/solution-legacy.ts 2024/day02/input-legacy.txt tolerate
```
