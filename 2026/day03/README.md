# Day 03 — Foggy Forest

[Puzzle](https://adventofcode.com/2026/day/3) · 2026-12-06 · part 1 24m30s · part 2 35m24s

## Writeup

Very naive: evaluate every tree as a top-left corner, then check the other three corners for each possible side length. No dedupe is needed because each square is visited only from its top-left corner.

Part 2 lets the square rotate. The same walk is reused with a rotation offset: the four corners become `(row, col + r)`, `(row + r, col + side)`, `(row + side - r, col)`, `(row + side, col + side - r)`, and every rotation from `0` to `maxSide - 2` is summed. Again very naive, with a fair bit of brute force and trial and error.

## Answers

| Part | Answer |
| --- | --- |
| 1 | `281` |
| 2 | `944` |

## Run

```sh
bun run day 2026 3
```
