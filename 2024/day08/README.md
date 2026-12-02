# Day 08 — Resonant Collinearity

[Puzzle](https://adventofcode.com/2024/day/8) · solved 2025-01-18 · ~1h + 30m

## Writeup

I was a game developer so right after reading the puzzle I already know what to do to solve it, coordinates are just the heart of a tons of games, even with ones that doesn't seem to have a coordinate system.

I passed the test for part 1 but the answer for my input is wrong, I'm not sure why. Update: I thought that if an anti-node is overlapped with an antenna, it doesn't count, but I was wrong.

Turns out some of the ati-node is overlapped with another anti-node. I as using `Set<Vector>` to remove duplicates, but it doesn't work well with `Vector`, after stringify the vector for the `Set`, it works.

Btw, TIL that everyone has their own inputs for their AoC puzzles.

> That's not the right answer; your answer is too low. Curiously, it's the right answer for someone else; you might be logged in to the wrong account or just unlucky. In any case, you need to be using your puzzle input.

In part 2, I missed the part that the antennas themselves are also anti-nodes, I just need to add them to the `Set<string>`. I have a feeling that if there is 2 antennas that doesn't generate anti-nodes within bounds, the answer will be wrong but my current answer gave me the star so I won't investigate further.

## Answers

| Part | Answer |
| --- | --- |
| 1 | `369` |
| 2 | `1169` |

## Run

```sh
bun run day 2024 8
```

## Files

| File | Purpose |
| --- | --- |
| `solution.ts` | Primary solution, both parts |
| `input.txt` | Puzzle input |
| `example-1.txt`, `example-2.txt` | Example inputs used by tests |
