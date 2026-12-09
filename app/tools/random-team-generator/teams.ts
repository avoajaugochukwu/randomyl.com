export interface Player {
  name: string;
  skill: number;
}

export interface Team {
  members: string[];
  total: number;
}

export function parseNames(text: string): string[] {
  return text
    .split(/[\n,]+/)
    .map((n) => n.trim())
    .filter((n) => n.length > 0);
}

export function parsePlayer(entry: string): Player | null {
  const m = entry.match(/^(.*?)[\s:]+(\d+)$/);
  if (!m || !m[1].trim()) return null;
  return { name: m[1].trim(), skill: Number(m[2]) };
}

export function teamCountForSize(people: number, size: number): number {
  return Math.ceil(people / Math.max(1, size));
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function clampTeams(teams: number, people: number): number {
  return Math.max(2, Math.min(teams, people));
}

export function splitIntoTeams(names: string[], teams: number): string[][] {
  const n = clampTeams(teams, names.length);
  const buckets: string[][] = Array.from({ length: n }, () => []);
  shuffle(names).forEach((name, i) => {
    buckets[i % n].push(name);
  });
  return buckets;
}

export function balancedTeams(players: Player[], teams: number): Team[] {
  const n = clampTeams(teams, players.length);
  const out: Team[] = Array.from({ length: n }, () => ({ members: [], total: 0 }));
  const ordered = shuffle(players).sort((a, b) => b.skill - a.skill);
  for (const p of ordered) {
    const minSize = Math.min(...out.map((t) => t.members.length));
    const open = shuffle(out.filter((t) => t.members.length === minSize));
    const target = open.reduce((best, t) => (t.total < best.total ? t : best));
    target.members.push(p.name);
    target.total += p.skill;
  }
  return out;
}
