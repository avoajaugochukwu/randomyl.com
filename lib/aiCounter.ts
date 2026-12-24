// Durable Object: one instance counts the day's AI requests, so parallel requests can't both get the last one.
const NETWORK_DAILY = 50;
const SITE_DAILY = 1000;
const SITE = 'site';

type Sql = { exec(query: string, ...bindings: unknown[]): { toArray(): Record<string, unknown>[] } };

export class AiCounter {
  private sql: Sql;

  constructor(ctx: { storage: { sql: Sql } }) {
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS uses (key TEXT PRIMARY KEY, day TEXT NOT NULL, count INTEGER NOT NULL)');
  }

  // No await after the body is read: check and count stay one step.
  async fetch(request: Request): Promise<Response> {
    const { network } = (await request.json()) as { network: string };
    const day = new Date().toISOString().slice(0, 10);
    this.sql.exec('DELETE FROM uses WHERE day < ?', day);

    if (this.used(network) >= NETWORK_DAILY) return Response.json({ full: 'network' });
    if (this.used(SITE) >= SITE_DAILY) return Response.json({ full: 'site' });

    for (const key of [network, SITE]) {
      this.sql.exec('INSERT INTO uses VALUES (?, ?, 1) ON CONFLICT(key) DO UPDATE SET count = count + 1', key, day);
    }
    return Response.json({ full: null });
  }

  private used(key: string): number {
    return Number(this.sql.exec('SELECT count FROM uses WHERE key = ?', key).toArray()[0]?.count ?? 0);
  }
}
