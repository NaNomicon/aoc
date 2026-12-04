const first = (input: string) => {
  let counts = new Map<number, number>(); // number:count
  input.split("\n")
    .filter(s => s != "")
    .map(s => Number(s))
    // reduce is used here only for its side effects; the callback returns
    // void, so `forEach` or a `for...of` loop would be the clearer choice.
    .reduce((prev, curr) => {
      counts.set(curr, (counts.get(curr) || 0) + 1)
    })

  // Comparator note: this returns a boolean, not a number. sort() coerces
  // true to 1 and false to 0, so it never returns a negative value. That
  // happens to order distinct counts correctly (1 only when the left count
  // is smaller), but it is not a valid comparator and ties are engine-defined.
  // Correct descending form: (a, b) => b[1] - a[1]
  let sorted = new Map([...counts.entries()].sort((a, b) => {
    // console.log({a, b})
    return b[1] > a[1];
  }));

  // console.log(sorted, [...sorted.entries()][0][0]);

  return [...sorted.entries()][0][0] * [...sorted.entries()][1][0] * [...sorted.entries()][2][0];
};

const expectedFirstSolution = 186276;

// Deliberately duplicated from first: part 2 only needs the other end of the
// sorted list, and this is kept naive on purpose.
const second = (input: string) => {
  let counts = new Map<number, number>(); // number:count
  input.split("\n")
    .filter(s => s != "")
    .map(s => Number(s))
  // Same side-effect-only reduce as in first.
    .reduce((prev, curr) => {
      counts.set(curr, (counts.get(curr) || 0) + 1)
    })

  // Same boolean comparator caveat as in first: valid here only because the
  // real input has no tie across the selected boundary.
  let sorted = [...new Map([...counts.entries()].sort((a, b) => {
    return b[1] > a[1];
  }))];

  console.log(sorted, sorted[sorted.length - 1]);

  return sorted[sorted.length - 1][0] * sorted[sorted.length - 2][0] * sorted[sorted.length - 3][0]
};

const expectedSecondSolution = 193050;

export { first, expectedFirstSolution, second, expectedSecondSolution };
