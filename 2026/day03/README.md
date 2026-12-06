# Day 03 — Foggy Forest

[Puzzle](https://adventofcode.com/2026/day/3) · 2026-12-06 · part 1 24m30s

## Writeup

Very naive: evaliate every tree as a left upper corner, then check the other three corners for each possible side length. No dedupe needed because each square is visited only from its top-left corner.

## Answers

| Part | Answer |
| --- | --- |
| 1 | `281` |
| 2 | |

## Run

```sh
bun run day 2026 3
```
