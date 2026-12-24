// Durable Object: one instance counts the day's AI requests, so parallel requests can't both get the last one.
const NETWORK_DAILY = 50;
const SITE_DAILY = 1000;
const SITE = 'site';

type Storage = {
  sql: { exec(query: string, ...bindings: unknown[]): { toArray(): Record<string, unknown>[] } };
  getAlarm(): Promise<number | null>;
  setAlarm(time: number): Promise<void>;
};

const today = () => new Date().toISOString().slice(0, 10);

export class AiCounter {
  private storage: Storage;
  private sql: Storage['sql'];

  constructor(ctx: { storage: Storage }) {
    this.storage = ctx.storage;
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS uses (key TEXT PRIMARY KEY, day TEXT NOT NULL, count INTEGER NOT NULL)');
  }

  // No await between reading the counts and writing them: check and count stay one step.
  async fetch(request: Request): Promise<Response> {
    const { network } = (await request.json()) as { network: string };
    const day = today();
    this.deleteOldDays();

    if (this.used(network) >= NETWORK_DAILY) return Response.json({ full: 'network' });
    if (this.used(SITE) >= SITE_DAILY) return Response.json({ full: 'site' });

    for (const key of [network, SITE]) {
      this.sql.exec('INSERT INTO uses VALUES (?, ?, 1) ON CONFLICT(key) DO UPDATE SET count = count + 1', key, day);
    }
    await this.alarmAfterMidnight();
    return Response.json({ full: null });
  }

  // Deletes network addresses once their day ends, even when no request follows.
  async alarm(): Promise<void> {
    this.deleteOldDays();
    if (this.sql.exec('SELECT 1 FROM uses LIMIT 1').toArray().length) await this.alarmAfterMidnight();
  }

  private deleteOldDays(): void {
    this.sql.exec('DELETE FROM uses WHERE day < ?', today());
  }

  private async alarmAfterMidnight(): Promise<void> {
    if ((await this.storage.getAlarm()) === null) {
      await this.storage.setAlarm(Date.parse(today()) + 24 * 60 * 60 * 1000 + 60_000);
    }
  }

  private used(key: string): number {
    return Number(this.sql.exec('SELECT count FROM uses WHERE key = ?', key).toArray()[0]?.count ?? 0);
  }
}
