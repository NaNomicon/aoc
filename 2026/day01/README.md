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

`b[1] > a[1]`: why did it work? Just watched prime solving d1 on stream and got a little confused when I saw him useing `-` instead of `>` too. I know I used it wrong, just want to know what's the correct usage is and why my code still work, is it because ts converts them to 0 and 1, and they accidentally match the predicate and logic? reduce with side effect: I remember a reduce-like method but didnt remmeber what it is. fisrt and second duplicate: yep, im lazy. [...sorted.entries()] spread three times: i know i know, lazy. let never reassigned: yeah I came back to coding "by hand" after a long time. No tie handling: I believe aoc wont give us input that needs tie handling, if they do, they've already mentioned it in the problem. lots of lazy approach is because i know the early days are easy, and aoc is meant to be solvable in different ways, not like they're trying to trick users.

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
