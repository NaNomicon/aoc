const COLORS = "roygbv".split("");

const parse = (input: string): string[][] => {
  return input
    .split("\n")
    .filter(s => s != "")
    .map(s => s.split(""));
}

const isRepeatable = (barcode: string[], pattern: string[]): bool => {
  let index = 0;
  // console.log("isRepeatable", {barcode, checkingSlice: pattern})

  if (pattern.filter(c => c == "?").length != 0){
    // TODO: use Set(barcode) for optimmization
    for (const color of COLORS){
      const illegibleIndex = pattern.findIndex(c => c == "?");
      if (illegibleIndex == -1) continue;

      const copyPattern = [...pattern];
      copyPattern[illegibleIndex] = color;
      // console.log("replaced at", illegibleIndex + 1, {pattern, copyPattern})

      if (isRepeatable(barcode, copyPattern)) return true;
    }

    return false;
  }

  while(index < barcode.length){
    // console.log("isRepeatable", {targetC: barcode[index], patternC: pattern[index % pattern.length], barcode, pattern, wrong: barcode[index] != "?" && pattern[index % pattern.length] != barcode[index]})
    if (barcode[index] != "?" && pattern[index % pattern.length] != barcode[index]) return false;
    index++;
  }

  return true;
}

const minInstructions = (barcode: string[]) : string[] => {
  // for substrings of length n, test if we can loop that substring.
  for (let checkingLength = 1; checkingLength <= barcode.length; checkingLength++){
    const checkingSlice = barcode.slice(0, checkingLength);
    if (!isRepeatable(barcode, checkingSlice)) continue;

    return checkingSlice;
  }

  return [];
}

const first = (input: string) => {
  // console.log("minInstructions(parse(input)[0])", minInstructions(parse(input)))
  return parse(input).reduce((acc, curVal) => {
    return acc + minInstructions(curVal).length;
  }, 0)
};

const expectedFirstSolution = 0;

const second = (input: string) => {
  return 0;
};

const expectedSecondSolution = 0;

export { first, expectedFirstSolution, second, expectedSecondSolution };
