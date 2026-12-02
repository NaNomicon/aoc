import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [yearArg, dayArg, partArg] = Bun.argv.slice(2);

if (!yearArg || !dayArg) {
  console.error('Usage: bun run day <year> <day> [1|2]');
  console.error('Example: bun run day 2024 1');
  process.exit(1);
}

if (partArg && partArg !== '1' && partArg !== '2') {
  console.error(`Invalid part "${partArg}". Use 1 or 2, or omit it to run both.`);
  process.exit(1);
}

const year = yearArg;
const day = dayArg.padStart(2, '0');
const dayDir = resolve(import.meta.dir, '..', year, `day${day}`);
const solutionPath = join(dayDir, 'solution.ts');
const inputPath = join(dayDir, 'input.txt');

if (!existsSync(solutionPath)) {
  console.error(`No solution found at ${solutionPath}`);
  process.exit(1);
}

if (!existsSync(inputPath)) {
  console.error(`No input found at ${inputPath}`);
  process.exit(1);
}

interface SolutionModule {
  first?: (input: string) => unknown;
  second?: (input: string) => unknown;
}

const solution = (await import(pathToFileURL(solutionPath).href)) as SolutionModule;
const input = readFileSync(inputPath, 'utf8');

if (partArg !== '2') {
  if (!solution.first) {
    console.error('solution.ts does not export first().');
    process.exit(1);
  }
  console.log(`Part 1: ${solution.first(input)}`);
}

if (partArg !== '1') {
  if (!solution.second) {
    console.error('solution.ts does not export second().');
    process.exit(1);
  }
  console.log(`Part 2: ${solution.second(input)}`);
}
