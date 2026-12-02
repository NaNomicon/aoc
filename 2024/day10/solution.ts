import * as assert from 'node:assert';
import { Vector } from 'vecti';

function parseInput(input: string): number[][] {
  return input.split('\n')
    .filter(s => s !== '')
    .map(l => l.split(''))
    .map(l => l.map(c => parseInt(c, 10)));
}

function findNextTrails(map: number[][], x: number, y: number): Vector[] {
  const curHeight = map[y][x];
  assert.ok(curHeight !== 9);

  const results = [] as Vector[];
  const nextTrail = curHeight + 1;

  // up
  if (y > 0 && map[y - 1][x] === nextTrail) {
    results.push(new Vector(x, y - 1));
  }
  // down
  if (y < map.length - 1 && map[y + 1][x] === nextTrail) {
    results.push(new Vector(x, y + 1));
  }
  // left
  if (x > 0 && map[y][x - 1] === nextTrail) {
    results.push(new Vector(x - 1, y));
  }
  // right
  if (x < map[0].length - 1 && map[y][x + 1] === nextTrail) {
    results.push(new Vector(x + 1, y));
  }

  return results;
}

function traverse(map: number[][], x: number, y: number): Set<string> {
  const curHeight = map[y][x];
  const results = new Set<string>();
  if (curHeight === 9) {
    results.add(JSON.stringify({ x, y }));
    return results;
  }

  const nextTrails = findNextTrails(map, x, y);
  if (nextTrails.length === 0) {
    return new Set<string>();
  }

  nextTrails.forEach(trail => {
    const res = traverse(map, trail.x, trail.y);

    Array.from(res).forEach(r => {
      results.add(r);
    });
  });

  return results;
}

function traverseDistinct(map: number[][], x: number, y: number): number {
  const curHeight = map[y][x];
  if (curHeight === 9) {
    return 1;
  }

  const nextTrails = findNextTrails(map, x, y);
  if (nextTrails.length === 0) {
    return 0;
  }

  let results = 0;
  nextTrails.forEach(trail => {
    results += traverseDistinct(map, trail.x, trail.y);
  });

  return results;
}

const first = (input: string) => {
  const parsed = parseInput(input);
  let scores = 0;
  for (let y = 0; y < parsed.length; y++) {
    for (let x = 0; x < parsed[0].length; x++) {
      if (parsed[y][x] !== 0) {
        continue;
      }

      const res = traverse(parsed, x, y);
      scores += res.size;
    }
  }

  return scores;
};

const expectedFirstSolution = 36;

const second = (input: string) => {
  const parsed = parseInput(input);
  let scores = 0;
  for (let y = 0; y < parsed.length; y++) {
    for (let x = 0; x < parsed[0].length; x++) {
      if (parsed[y][x] !== 0) {
        continue;
      }

      scores += traverseDistinct(parsed, x, y);
    }
  }

  return scores;
};

const expectedSecondSolution = 81;

export { first, expectedFirstSolution, second, expectedSecondSolution };
