const readMap = (input: string): bool[][] => {
  return input
    .split("\n")
    .filter(s => s != "")
    .map(s => s
      .split("")
      .map(c => c == "#")
    );
}

const countSquares = (map: bool[][]) : number => {
  const maxSide = map.length;
  let count = 0;

  map.forEach((row, rowIndex) => {
    row.forEach((isTree, colIndex) => {
      if (!isTree) return;

      for (let side = 1; side <= maxSide; side++){
        if (rowIndex + side >= maxSide || colIndex + side >= maxSide) continue;
        if (!map[rowIndex][colIndex + side]) continue;
        if (!map[rowIndex + side][colIndex]) continue;
        if (!map[rowIndex + side][colIndex + side]) continue;

        // console.log("Found square at corner ", {rowIndex, colIndex})
        count++;
      }
    })
  })

  return count;
}

const first = (input: string) => {
  return countSquares(readMap(input));
};

const expectedFirstSolution = 0;

const second = (input: string) => {
  return 0;
};

const expectedSecondSolution = 0;

export { first, expectedFirstSolution, second, expectedSecondSolution };
