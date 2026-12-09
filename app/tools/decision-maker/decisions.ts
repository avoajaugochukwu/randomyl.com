export const PRESETS: { label: string; options: string[] }[] = [
  { label: 'Yes / No / Maybe', options: ['Yes', 'No', 'Maybe'] },
  { label: 'Left / Right', options: ['Left', 'Right'] },
  { label: 'Heads / Tails', options: ['Heads', 'Tails'] },
  { label: 'Rock / Paper / Scissors', options: ['Rock', 'Paper', 'Scissors'] },
];

export function parseOptions(raw: string): string[] {
  return raw
    .split(/[\n,]/)
    .map((o) => o.trim())
    .filter((o) => o.length > 0);
}

export function pickWinners(options: string[], count: number): string[] {
  const pool = [...options];
  const n = Math.max(1, Math.min(count, pool.length));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, n);
}

export function removeOptions(raw: string, picked: string[]): string {
  const gone = new Set(picked);
  return parseOptions(raw)
    .filter((o) => !gone.has(o))
    .join('\n');
}
