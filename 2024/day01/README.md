# Day 01 — Historian Hysteria

[Puzzle](https://adventofcode.com/2024/day/1) · solved 2025-01-09 · ~60m

## Writeup

Sorted both lists. Part 1 sums the absolute differences between matching positions.

Part 2 counts occurrences in the right list and multiplies each left value by its count.

## Answers

| Part | Answer |
| --- | --- |
| 1 | `1889772` |
| 2 | `23228917` |

## Run

```sh
bun run day 2024 1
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

The earlier CLI took a mode and an input path:

```sh
bun 2024/day01/solution-legacy.ts DISTANCE 2024/day01/input-legacy.txt
bun 2024/day01/solution-legacy.ts SIMILARITY 2024/day01/input-legacy.txt
```
