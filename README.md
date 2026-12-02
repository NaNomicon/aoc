# Advent of Code

Personal Advent of Code workspace. I solve the puzzles by hand; AI helps organize notes and draft the writeups in each day's README.

Years: [2024](./2024/README.md) · [2026](./2026/README.md)

## Layout

```
<year>/
  README.md          # year index
  dayNN/
    README.md        # writeup, answers, run notes
    solution.ts      # primary solution, both parts
    input.txt        # puzzle input
    example-1.txt    # fallback example for part 1
    example-2.txt    # fallback example for part 2
    examples/
      part1/
        01.in        # example input
        01.expected  # expected answer
      part2/
```

Additional solution files may live beside `solution.ts`, for example `solution-legacy.ts` for an earlier attempt. The runner and tests only use `solution.ts`.

## Workflow

1. Scaffold a day with `bun run new-day 2025 1 "Puzzle Title"`.

2. Paste the puzzle input into that day's `input.txt`.
3. Solve by hand in `solution.ts`.
4. Use an AI harness to organize the writeup in that day's `README.md`; it must not edit solution code.

A part marked `unsolved` in a day's README is not asserted by the example tests.

To test several examples for a part, add `.in`/`.expected` pairs under `examples/partN/`. A non-empty directory replaces the fallback `example-N.txt` for that part.

## Commands

```sh
bun install
bun run day 2024 1        # both parts
bun run day 2024 1 2      # only part 2
bun test                  # run every day's examples
bun run new-day 2025 1
```

`solution.ts` exports `first`, `second`, `expectedFirstSolution`, and `expectedSecondSolution`. Tests use `examples/partN/*.in` with matching `.expected` files when present, otherwise `example-N.txt` plus the expected constant. The runner feeds `input.txt`.

## Provenance

The 2024 solutions were folded from two repositories:

- [NaNomicon/aoc-2024-ts](https://github.com/NaNomicon/aoc-2024-ts): days 1–12, now the primary `solution.ts` files.
- [NaNomicon/aoc-2024](https://github.com/NaNomicon/aoc-2024): days 1–4, preserved verbatim as `solution-legacy.ts`.

Only file names changed during the move; solution code is unmodified.

The 2024 day scaffolding came from the MIT-licensed [Advent of Code TypeScript Template](https://github.com/edge33/AdventOfCode-typescript-template); see `LICENSE`.

## Input note

Advent of Code asks participants not to publish puzzle inputs. The earlier repositories were public and already contained these inputs. If this repository becomes public, consider keeping it private or removing `input.txt` files.
