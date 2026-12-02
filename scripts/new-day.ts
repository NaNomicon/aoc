import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [yearArg, dayArg, ...titleParts] = Bun.argv.slice(2);

if (!yearArg || !dayArg) {
  console.error('Usage: bun run new-day <year> <day> [title]');
  console.error('Example: bun run new-day 2025 1 Historian Hysteria');
  process.exit(1);
}

if (!/^\d{4}$/.test(yearArg)) {
  console.error(`Invalid year "${yearArg}". Use four digits.`);
  process.exit(1);
}

const dayNumber = Number(dayArg);
if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 25) {
  console.error(`Invalid day "${dayArg}". Use 1-25.`);
  process.exit(1);
}

const day = String(dayNumber).padStart(2, '0');
const title = titleParts.join(' ') || `Day ${dayNumber}`;
const dayDir = resolve(import.meta.dir, '..', yearArg, `day${day}`);

if (existsSync(dayDir)) {
  console.error(`Day already exists: ${dayDir}`);
  process.exit(1);
}

mkdirSync(dayDir, { recursive: true });
writeFileSync(
  join(dayDir, 'solution.ts'),
  `const first = (input: string) => {
  return 0;
};

const expectedFirstSolution = 0;

const second = (input: string) => {
  return 0;
};

const expectedSecondSolution = 0;

export { first, expectedFirstSolution, second, expectedSecondSolution };
`,
);
writeFileSync(join(dayDir, 'input.txt'), '');
writeFileSync(join(dayDir, 'example-1.txt'), '');
mkdirSync(join(dayDir, 'examples', 'part1'), { recursive: true });
mkdirSync(join(dayDir, 'examples', 'part2'), { recursive: true });
writeFileSync(join(dayDir, 'examples', 'part1', '.gitkeep'), '');
writeFileSync(join(dayDir, 'examples', 'part2', '.gitkeep'), '');
writeFileSync(join(dayDir, 'example-2.txt'), '');
writeFileSync(
  join(dayDir, 'README.md'),
  `# Day ${day} — ${title}

[Puzzle](https://adventofcode.com/${yearArg}/day/${dayNumber}) · ${new Date()
    .toISOString()
    .slice(0, 10)}

## Writeup

## Answers

| Part | Answer |
| --- | --- |
| 1 | |
| 2 | |

## Run

\`\`\`sh
bun run day ${yearArg} ${dayNumber}
\`\`\`
`,
);

console.log(`Created ${dayDir}`);
