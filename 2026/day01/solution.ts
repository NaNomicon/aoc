const first = (input: string) => {
  let counts = new Map<number, number>(); // number:count
  input.split("\n")
    .filter(s => s != "")
    .map(s => Number(s))
    .reduce((prev, curr) => {
      counts.set(curr, (counts.get(curr) || 0) + 1)
    })

  let sorted = new Map([...counts.entries()].sort((a, b) => {
    console.log({a, b})
    return b[1] > a[1];
  }));

  console.log(sorted, [...sorted.entries()][0][0]);

  return [...sorted.entries()][0][0] * [...sorted.entries()][1][0] * [...sorted.entries()][2][0];
};

const expectedFirstSolution = 186276;

const second = (input: string) => {
  return 0;
};

const expectedSecondSolution = 0;

export { first, expectedFirstSolution, second, expectedSecondSolution };
