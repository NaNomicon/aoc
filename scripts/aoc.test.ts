import { describe, expect, it } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dir, '..');
const years = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name))
  .map((entry) => entry.name)
  .sort();

interface ExampleCase {
  name: string;
  input: string;
  expected: string;
}

function loadExampleCases(dayDir: string, part: 1 | 2): ExampleCase[] {
  const dir = join(dayDir, 'examples', `part${part}`);
  if (!existsSync(dir)) {
    return [];
  }

  const entries = readdirSync(dir).sort();
  const inputs = entries.filter((file) => file.endsWith('.in'));
  const expectedFiles = entries.filter((file) => file.endsWith('.expected'));

  for (const file of inputs) {
    const expectedName = `${file.slice(0, -3)}.expected`;
    if (!expectedFiles.includes(expectedName)) {
      throw new Error(`Missing ${join(dir, expectedName)} for ${join(dir, file)}`);
    }
  }

  for (const file of expectedFiles) {
    const inputName = `${file.slice(0, -9)}.in`;
    if (!inputs.includes(inputName)) {
      throw new Error(`Missing ${join(dir, inputName)} for ${join(dir, file)}`);
    }
  }

  return inputs.map((file) => {
    const name = file.slice(0, -3);
    return {
      name,
      input: readFileSync(join(dir, file), 'utf8'),
      expected: readFileSync(join(dir, `${name}.expected`), 'utf8').trim(),
    };
  });
}

function check(label: string, actual: unknown, expected: string) {
  expect({ label, result: String(actual) }).toEqual({ label, result: expected });
}

for (const year of years) {
  describe(year, () => {
    const yearDir = join(root, year);
    const days = readdirSync(yearDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && /^day\d{2}$/.test(entry.name))
      .map((entry) => entry.name)
      .sort();

    for (const day of days) {
      const dayDir = join(yearDir, day);
      const solutionPath = join(dayDir, 'solution.ts');

      if (!existsSync(solutionPath)) {
        continue;
      }

      it(day, async () => {
        const solution = await import(pathToFileURL(solutionPath).href);
        const readmePath = join(dayDir, 'README.md');
        const part2Unsolved =
          existsSync(readmePath) &&
          /\|\s*2\s*\|\s*unsolved\s*\|/i.test(readFileSync(readmePath, 'utf8'));

        const part1Cases = loadExampleCases(dayDir, 1);
        if (part1Cases.length > 0) {
          for (const example of part1Cases) {
            check(
              `${day} part 1 ${example.name}`,
              solution.first(example.input),
              example.expected,
            );
          }
        } else {
          const firstExample = readFileSync(join(dayDir, 'example-1.txt'), 'utf8');
          check(
            `${day} part 1`,
            solution.first(firstExample),
            String(solution.expectedFirstSolution),
          );
        }

        if (
          part2Unsolved ||
          !solution.second ||
          solution.expectedSecondSolution == null
        ) {
          return;
        }

        const part2Cases = loadExampleCases(dayDir, 2);
        if (part2Cases.length > 0) {
          for (const example of part2Cases) {
            check(
              `${day} part 2 ${example.name}`,
              solution.second(example.input),
              example.expected,
            );
          }
          return;
        }

        const secondExamplePath = join(dayDir, 'example-2.txt');
        if (!existsSync(secondExamplePath)) {
          return;
        }

        check(
          `${day} part 2`,
          solution.second(readFileSync(secondExamplePath, 'utf8')),
          String(solution.expectedSecondSolution),
        );
      });
    }
  });
}
