# Day 04 — Perilous Pier

[Puzzle](https://adventofcode.com/2026/day/4) · 2026-12-06 · part 1 52m34s

## Writeup
Just took a peek at day 4. It has more words than the first three days, so I'm hesitating to get started on it.

For problems like this I like to try the naive brute-force solution first, using some kind of recursive function, and that is what I did here.

The approach is as naive as it gets: try every prefix length, recursively substitute a color for each `?` in that prefix, and keep the first length whose instructions reproduce the barcode. It is a brute force with a small tree, so it finishes in milliseconds.

The first run looked slow only because I had left `console.log` calls inside the recursion. With them removed the same search is instant. This is AoC, not LeetCode: the input is small and the naive version is usually good enough.

I also capped the prefix length at `barcode.length - 1`, which scored a barcode with no shorter period as zero instead of its full length. Allowing the whole barcode as a pattern fixed it and moved the total from 7060 to 7843.

## Answers

| Part | Answer |
| --- | --- |
| 1 | `7843` |
| 2 | |

## Run

```sh
bun run day 2026 4
```
