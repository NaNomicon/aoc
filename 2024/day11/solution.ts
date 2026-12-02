function parse(input: string): Map<number, number> {
  const nums = input.split(' ')
    .filter(s => s !== '')
    .map(s => parseInt(s));

  const map = new Map<number, number>();
  nums.forEach(num => map.set(num, 1));

  return map;
}

function blink(nums: Map<number, number>): Map<number, number> {
  const clones = new Map<number, number>();

  Array.from(nums.keys())
    .forEach(key => {
      const value = nums.get(key)!;
      const nDigits = Math.floor(Math.log10(key)) + 1;

      switch (true) {
        case key === 0:
          // eslint-disable-next-line no-case-declarations
          const nums1 = clones.get(1) || 0;
          clones.set(1, nums1 + value);
          break;
        case nDigits % 2 === 0:
          // eslint-disable-next-line no-case-declarations
          const firstKey = Math.floor(key / Math.pow(10, nDigits / 2));
          // eslint-disable-next-line no-case-declarations
          const secondKey = key % Math.pow(10, nDigits / 2);
          // eslint-disable-next-line no-case-declarations
          const first = clones.get(firstKey) || 0;
          // eslint-disable-next-line no-case-declarations
          const second = clones.get(secondKey) || 0;

          if (firstKey === secondKey) {
            clones.set(firstKey, first + 2 * value);
            break;
          }

          clones.set(firstKey, first + value);
          clones.set(secondKey, second + value);
          break;
        default:
          // eslint-disable-next-line no-case-declarations
          const num = clones.get(key * 2024) || 0;
          clones.set(key * 2024, num + value);
          break;
      }
    });

  return clones;
}

const first = (input: string, nIterations = 25) => {
  let nums = parse(input);
  for (let i = 0; i < nIterations; i++) {
    nums = blink(nums);
    if (i <= 7) {
      // console.log(i, Array.from(nums.keys())
      //   .reduce((acc, curr) => acc + nums.get(curr)!, 0), Array.from(nums.keys()));
    }
  }

  return Array.from(nums.keys())
    .reduce((acc, curr) => acc + nums.get(curr)!, 0);
};

const expectedFirstSolution = 55312;

const second = (input: string) => {
  return first(input, 75);
};

const expectedSecondSolution = 65601038650482;

export { first, expectedFirstSolution, second, expectedSecondSolution };
