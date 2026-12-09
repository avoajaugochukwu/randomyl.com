export function parseNames(text: string): string[] {
  return text
    .split(/[\n,]+/)
    .map((n) => n.trim())
    .filter((n) => n.length > 0);
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function splitIntoTeams(names: string[], teams: number): string[][] {
  const n = Math.max(2, Math.min(teams, names.length));
  const buckets: string[][] = Array.from({ length: n }, () => []);
  shuffle(names).forEach((name, i) => {
    buckets[i % n].push(name);
  });
  return buckets;
}
