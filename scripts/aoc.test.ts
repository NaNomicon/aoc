import { describe, expect, it } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dir, '..');
const years = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name))
  .map((entry) => entry.name)
  .sort();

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
        const firstExample = readFileSync(join(dayDir, 'example-1.txt'), 'utf8');
        expect(solution.first(firstExample)).toBe(solution.expectedFirstSolution);

        const secondExamplePath = join(dayDir, 'example-2.txt');
        const readmePath = join(dayDir, 'README.md');
        const part2Unsolved =
          existsSync(readmePath) &&
          /\|\s*2\s*\|\s*unsolved\s*\|/i.test(readFileSync(readmePath, 'utf8'));

        if (
          !part2Unsolved &&
          solution.second &&
          solution.expectedSecondSolution != null &&
          existsSync(secondExamplePath)
        ) {
          const secondExample = readFileSync(secondExamplePath, 'utf8');
          expect(solution.second(secondExample)).toBe(
            solution.expectedSecondSolution,
          );
        }
      });
    }
  });
}
