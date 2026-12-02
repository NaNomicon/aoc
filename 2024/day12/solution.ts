import { Vector } from 'vecti';

function parse(input: string): string[][] {
  return input.split('\n')
    .filter(s => s !== '')
    .map(l => l.split(''));
};

function isSameRegion(map: string[][], coord1: Vector, coord2: Vector): boolean {
  return map[coord1.y][coord1.x] === map[coord2.y][coord2.x]
    && isNeighbor(coord1, coord2);
}

function isNeighbor(coord1: Vector, coord2: Vector): boolean {
  if (coord1.x === coord2.x && coord1.y === coord2.y) {
    return false;
  }

  return (Math.abs(coord1.x - coord2.x) === 1 && coord1.y === coord2.y)
    || (Math.abs(coord1.y - coord2.y) === 1 && coord1.x === coord2.x);
}

function findAllNeighbors(map: string[][], coord: Vector): Vector[] {
  const result: Vector[] = [];

  map.forEach((row, y) => {
    row.forEach((_, x) => {
      if (!isSameRegion(map, coord, new Vector(x, y))) {
        return;
      }

      result.push(new Vector(x, y));
    });
  });

  return result;
}

function chunk(map: string[][], coord: Vector, visited: Set<string> = new Set<string>()): Vector[] {
  const result = [] as Vector[];
  const neighbors = findAllNeighbors(map, coord);
  result.push(coord);

  if (neighbors.length === 0) {
    return result;
  }

  neighbors.forEach(neighbor => {
    if (visited.has(JSON.stringify(neighbor))) {
      return;
    }
    visited.add(JSON.stringify(neighbor));

    const neighborsOf = chunk(map, neighbor, visited);
    for (const neighborOf of neighborsOf) {
      if (!result.every(r => JSON.stringify(r) !== JSON.stringify(neighborOf))) {
        continue;
      }

      result.push(neighborOf);
    }
  });

  return result;
}

function chunks(map: string[][], visited: Set<string> = new Set<string>()): Vector[][] {
  const result = [] as Vector[][];

  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      const coord = new Vector(x, y);
      if (visited.has(JSON.stringify(coord))) {
        continue;
      }

      visited.add(JSON.stringify(coord));

      const _chunk = chunk(map, coord, visited);
      if (_chunk.length > 0) {
        result.push(_chunk);
      }
    }
  }

  return result;
}

function area(vects: Vector[]): number {
  return vects.length;
}

function perimeter(map: string[][], vects: Vector[]): number {
  // cal peri based on n neighbors of each vect
  return vects.reduce((acc, curr) => {
    const neighbors = findAllNeighbors(map, curr);
    switch (neighbors.length) {
      case 0:
        return acc + 4;
      case 4:
        return acc;
      case 1:
        return acc + 3;
      case 2:
        return acc + 2;
      case 3:
        return acc + 1;
    }
  }, 0);
}

function outerCorners(map: string[][], vects: Vector[]): number {
  console.log('vects', vects);
  return vects.reduce((acc, curr) => {
    const neighbors = findAllNeighbors(map, curr);
    switch (neighbors.length) {
      case 0:
        return acc + 4;
      case 1:
        return acc + 2;
      case 2:
        if (neighbors.every(n => n.x === curr.x)
          || neighbors.every(n => n.y === curr.y)
        ) {
          return acc;
        }
        return acc + 1;
      case 3:
      case 4:
        return acc;
    }
  }, 0);
}

function innerCorners(map: string[][], vects: Vector[]): number {
  return vects.reduce((acc, curr) => {
    const neighbors = findAllNeighbors(map, curr);
    switch (neighbors.length) {
      case 0:
      case 1:
        return acc;
      case 2:
        if (neighbors.every(n => n.x === curr.x)
          || neighbors.every(n => n.y === curr.y)) {
          return acc + 1;
        }
        return acc;
      case 3:
        // todo
        return 0;
      case 4:
        // todo
        return 0;
    }
  }, 0);
}

const first = (input: string) => {
  const parsed = parse(input);
  const _chunks = chunks(parsed);

  return _chunks.reduce((acc, curr) => {
    const _area = area(curr);
    const peri = perimeter(parsed, curr);
    return acc + _area * peri;
  }, 0);
};

const expectedFirstSolution = 1930;

const second = (input: string) => {
  const parsed = parse(input);
  const _chunks = chunks(parsed);
  console.log('outerCorners', outerCorners(parsed, _chunks[2]));

  return 1 || _chunks.reduce((acc, curr) => {
    const _area = area(curr);
    const _outerCorners = outerCorners(parsed, curr);
    const _innerCorners = innerCorners(parsed, curr);

    return acc + _area * (_outerCorners + _innerCorners);
  }, 0);
};

const expectedSecondSolution = 1;

export { first, expectedFirstSolution, second, expectedSecondSolution };
