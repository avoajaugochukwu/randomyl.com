// Every AI route goes through `admit` before it calls OpenAI: input check, then the daily limits.
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { NextResponse } from 'next/server';
import { PROMPT_MAX } from './aiLimits';

const BODY_MAX = 4_000;

declare global {
  interface CloudflareEnv {
    AI_COUNTER?: {
      idFromName(name: string): unknown;
      get(id: unknown): { fetch(url: string, init: RequestInit): Promise<Response> };
    };
  }
}

type Body = Record<string, unknown>;

export const promptText = (value: unknown): string | null =>
  typeof value === 'string' && value.trim() !== '' && value.length <= PROMPT_MAX ? value : null;

export const oneOf = <T extends string>(value: unknown, allowed: readonly T[]): T | null =>
  allowed.find((item) => item === value) ?? null;

const refuse = (status: number, error: string) => NextResponse.json({ error }, { status });

async function readBody(req: Request): Promise<Body | null> {
  try {
    const raw = await req.text();
    if (raw.length > BODY_MAX) return null;
    const body: unknown = JSON.parse(raw);
    return body && typeof body === 'object' ? (body as Body) : null;
  } catch {
    return null;
  }
}

// An IPv4 address, or the /64 of an IPv6 one.
function clientNetwork(req: Request): string {
  const ip = req.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (!ip.includes(':')) return ip;
  const [head, tail] = ip.split('::').map((part) => (part ? part.split(':') : []));
  const zeros = tail ? Array<string>(Math.max(0, 8 - head.length - tail.length)).fill('0') : [];
  return [...head, ...zeros, ...(tail ?? [])].slice(0, 4).join(':');
}

async function overLimit(req: Request): Promise<NextResponse | null> {
  // `next dev` has no Worker to hold the counter.
  if (process.env.NODE_ENV === 'development') return null;
  try {
    const counter = getCloudflareContext().env.AI_COUNTER!;
    const res = await counter
      .get(counter.idFromName('global'))
      .fetch('https://ai-counter/', { method: 'POST', body: JSON.stringify({ network: clientNetwork(req) }) });
    const { full } = (await res.json()) as { full: 'network' | 'site' | null };
    if (full === 'network') return refuse(429, "You've used all of today's AI requests. Please try again tomorrow.");
    if (full === 'site') return refuse(429, 'Our AI tools have reached their limit for today. Please try again tomorrow.');
    if (full !== null) throw new Error('Bad counter reply');
    return null;
  } catch (error) {
    console.error('AI counter failed:', error);
    return refuse(503, 'The AI tools are unavailable right now. Please try again later.');
  }
}

/** The list the model was asked for, or null when its reply has the wrong shape. Pages render these values as text. */
export function replyList(raw: string | null, key: string, required: string[]): Body | null {
  const reply = JSON.parse(raw || 'null') as Body | null;
  const items = reply?.[key];
  const ok =
    Array.isArray(items) &&
    items.every(
      (item: Body | null) =>
        !!item &&
        required.every((field) => typeof item[field] === 'string') &&
        Object.values(item).every((value) => value === null || typeof value === 'string'),
    );
  return ok ? reply : null;
}

/** The checked input, or the response that refuses the request. `parse` returns null for bad input. */
export async function admit<T extends object>(req: Request, parse: (body: Body) => T | null): Promise<T | NextResponse> {
  const body = await readBody(req);
  const input = body && parse(body);
  if (!input) return refuse(400, `Check your input. Requests can be up to ${PROMPT_MAX} characters.`);
  return (await overLimit(req)) ?? input;
}
