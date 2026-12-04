// LLM's "better" code for reference, not mine

const countIds = (input: string) => {
  const counts = new Map<number, number>();
  for (const line of input.split('\n')) {
    if (line === '') continue;
    const id = Number(line);
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return counts;
};

const productAt = (counts: Map<number, number>, end: 'top' | 'bottom') => {
  const sorted = [...counts].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const picked = end === 'top' ? sorted.slice(0, 3) : sorted.slice(-3);
  return picked.reduce((product, [id]) => product * id, 1);
};

const first = (input: string) => productAt(countIds(input), 'top');
const second = (input: string) => productAt(countIds(input), 'bottom');

export { first, second };
