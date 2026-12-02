# Day 02 — Fulminating Farmland

[Puzzle](https://adventofcode.com/2026/day/2) · 2026-12-02 · part 1 30m16s

## Writeup
Tripping up with example 2 where program matches the waypoints' first waypoints exactly, I counted 5, example says 11. I'm confused. So it NEEDS to move even if it's already on the correct color. got it

### Attempt 1 (25m12s, captured 2026-12-02)

Parse the waypoint color string and the program string, then for each commanded color chop the current waypoint and skip forward until that color appears. The return value is the number of waypoint slots consumed.

This passes all four added part 1 examples (`16`, `11`, `30`, `35`). It does not model travel distance between waypoints or wrap-around. The code is preserved in git history before changing direction.

### Final approach (part 1)

Walk the waypoint string for each program color. Each consumed waypoint counts as one step: consume the current waypoint first, wrap at the end of the string, then skip forward until the commanded color appears.

Initially missed that the waypoint string repeats. The examples are short enough to fit without wrapping, so they passed while the non-repeating version failed on the long input.

## Answers
| Part | Answer |
| --- | --- |
| 1 | `3400` |
| 2 | |

## Run

```sh
bun run day 2026 2
```
