const readMap = (input: string): bool[][] => {
  return input
    .split("\n")
    .filter(s => s != "")
    .map(s => s
      .split("")
      .map(c => c == "#")
    );
}

const countSquaresRotatable = (map: bool[][], rotation: number = 0, d = false) : number => {
  const maxSide = map.length;
  let count = 0;

  map.forEach((row, rowIndex) => {
    row.forEach((isTree, colIndex) => {
      for (let side = 1; side <= maxSide; side++){
        // indices out of bound
        if (rowIndex + side >= maxSide
          || colIndex + side >= maxSide
          || rotation >= side
          || colIndex + rotation >= maxSide
          || rowIndex + side - rotation < 0
          || colIndex + side - rotation < 0
        ) continue;

        // left upper corner
        if (!map[rowIndex][colIndex + rotation]) continue;

        if (!map[rowIndex + rotation][colIndex + side]) continue;
        if (!map[rowIndex + side - rotation][colIndex]) continue;
        if (!map[rowIndex + side][colIndex + side - rotation]) continue;

        d && console.log("Found square at corner ", {rowIndex, colIndex, side, rotation})
        count++;
      }
    })
  })

  return count;
}

const countSquares = (map: bool[][], d) : number => {
  const maxSide = map.length;
  let count = 0;
  for (let rotation = 0; rotation < maxSide - 1; rotation++){
      count += countSquaresRotatable(map, rotation, d);
  }

  return count;
}

const first = (input: string) => {
  return countSquaresRotatable(readMap(input));
};

const expectedFirstSolution = 0;

const second = (input: string) => {
  return countSquares(readMap(input), true);
};

const expectedSecondSolution = 0;

export { first, expectedFirstSolution, second, expectedSecondSolution };
