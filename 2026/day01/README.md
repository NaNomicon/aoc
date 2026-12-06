# Day 01 — Dusty Shed

[Puzzle](https://adventofcode.com/2026/day/1) · 2026-12-02 · part 1 23m20s · part 2 4m53s

## Writeup
only six more types of things
labeled with the ID number of the type of thing they contain
a list of each container's ID number

11m 22s elapsed, I need to search how to convert str -> number. What a shame, I've been relying on AI for a while.

Part 1 was easy and naive. I didn't bother to clean the code up; that's usually enough for part 1. I expect part 2 to be harder and not solvable this naively. It's fun to do manual coding every once in a while — googling as I code is fun. I missed those days.

Part 2 was correct too. Day 1 being easy is understandable; I ended up just copying part 1 for part 2.

## Review notes

`b[1] > a[1]`: why did it work? I had just watched prime solve day 1 on stream and got confused when I saw him use `-` instead of `>`. I know I used it wrong; I wanted to know the correct usage, and why my code still worked. Is it because TypeScript converts the comparison to 0 and 1, and it accidentally matches the predicate and the logic?

The other points I flagged: side-effect `reduce` (I remembered there is a reduce-like method but not what it is), duplicated `first` and `second` (yes, I'm lazy), `[...sorted.entries()]` spread three times (I know, lazy), and `let` bindings never reassigned (I came back to coding by hand after a long time).

No tie handling: I believe AoC will not give input that needs it, and if they do, they mention it in the problem. Much of the lazy approach is because the early days are easy, and AoC is meant to be solvable in different ways rather than to trick people.

### Review answers

- `sort()` takes the callback's return value as a number: `true` becomes `1`, `false` becomes `0`, so the comparator never returns a negative value.
- It still sorts because `1` only appears when the left count is smaller, which is exactly the condition for moving that element after a larger one. For distinct counts this gives descending order. It is not a valid comparator, though: `cmp(a, b) = 0` while `cmp(b, a) = 1`, so ties are engine-defined.
- Correct descending comparator: `(a, b) => b[1] - a[1]`.
- For the side-effect-only `reduce`, use `forEach` or `for...of`; reduce is for producing an accumulated value.
- Tie handling is consciously skipped: AoC states tie-breaking when it matters, so the code relies on the input.

For contrast, `clanker.ts` holds an LLM-written version of the same logic; it is reference only, not the solution.

## Answers

| Part | Answer |
| --- | --- |
| 1 | `59343240` |
| 2 | `305154080` |

## Run

```sh
bun run day 2026 1
```
