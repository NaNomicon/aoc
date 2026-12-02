function decode(input: string): string[] {
  let id = 0;
  let isEmpty = false;
  let result = [] as string[];
  for (const char of input) {
    const nBlocks = parseInt(char, 10);
    result = result.concat(new Array(nBlocks).fill(isEmpty ? '.' : id));

    if (!isEmpty) {
      id++;
    }

    isEmpty = !isEmpty;
  }

  return result;
}

function compact(mInput: string[]): string[] {
  const input = [...mInput];
  let rightIndex = 0;
  let leftIndex = input.length - 1;

  while (rightIndex < leftIndex) {
    if (input[rightIndex] !== '.') {
      rightIndex++;
      continue;
    }

    if (input[leftIndex] === '.') {
      leftIndex--;
      continue;
    }

    input[rightIndex] = input[leftIndex];
    input[leftIndex] = '.';

    rightIndex++;
    leftIndex--;
  }

  return input;
}

type FileBlock = {
  fileId: number | null,
  startingIndex: number,
  length: number
}

function parseInput(input: string): FileBlock[] {
  let id = 0;
  let isEmpty = false;
  const result = [] as FileBlock[];
  let curIndex = 0;
  for (const char of input) {
    const nBlocks = parseInt(char, 10);
    result.push({ fileId: isEmpty ? null : id, startingIndex: curIndex, length: nBlocks });

    if (!isEmpty) {
      id++;
    }

    isEmpty = !isEmpty;
    curIndex += nBlocks;
  }

  return result;
}

function compactFile(input: FileBlock[]): FileBlock[] {
  const result: FileBlock[] = [...input];

  for (let i = result.length - 1; i >= 0; i--) {
    const block = result[i];
    if (block.fileId === null) {
      continue;
    }

    for (let j = 0; j < result.length; j++) {
      const emptyBlock = result[j];
      if (emptyBlock.fileId !== null) {
        continue;
      }

      if (emptyBlock.startingIndex > block.startingIndex) {
        break;
      }

      if (emptyBlock.length < block.length) {
        continue;
      }

      result[i] = { ...emptyBlock, startingIndex: block.startingIndex, length: block.length };
      result[j] = { ...block, startingIndex: emptyBlock.startingIndex };

      // splits empty block into two, a non-empty block and the empty
      if (emptyBlock.length > block.length) {
        result.splice(j + 1, 0, {
          fileId: null,
          startingIndex: emptyBlock.startingIndex + block.length,
          length: emptyBlock.length - block.length,
        });
      }

      break;
    }
  }

  return result;
}

function checksum(input: string[]): number {
  return input.reduce((acc, curr, index) => {
    if (curr === '.') {
      return acc;
    }

    return acc + parseInt(curr, 10) * index;
  }, 0);
}

function expandFile(input: FileBlock[]): string[] {
  let result: string[] = [];

  for (const block of input) {
    if (block.fileId === null) {
      result = result.concat(Array(block.length).fill('.'));
      continue;
    }

    result = result.concat(new Array(block.length).fill(block.fileId.toString()));
  }
  return result;
}

const first = (input: string) => {
  const decoded = decode(input.trim());
  const compacted = compact(decoded);
  return checksum(compacted);
};

const expectedFirstSolution = 1928;

const second = (input: string) => {
  const parsed = parseInput(input.trim());
  const compacted = compactFile(parsed);
  const expanded = expandFile(compacted);
  return checksum(expanded);
};

const expectedSecondSolution = 2858;

export { first, expectedFirstSolution, second, expectedSecondSolution };
