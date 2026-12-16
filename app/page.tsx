import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { JsonLd, websiteJsonLd, orgJsonLd } from '@/lib/jsonld';
import ToolsList from '@/components/tools/ToolsList';
import ToolSearch from '@/components/tools/ToolSearch';
import { PostRow } from '@/components/PostRow';
import { getAllPosts } from '@/lib/posts';
import { buildSearchIndex } from '@/lib/search';
import { tools } from '@/app/config/tools';
import QuickRoll from '@/components/home/QuickRoll';

const QUICK_TILES = [
  { href: '/tools/truth-or-dare-generator', name: 'Truth or dare', out: 'Dare: speak in rhymes for one round' },
  { href: '/tools/would-you-rather-generator', name: 'Would you rather', out: 'Fly, or turn invisible?' },
  { href: '/tools/random-team-generator', name: 'Team generator', out: 'Team 2: Ana, Bo, Cy, Dee' },
  { href: '/tools/random-letter-generator', name: 'Letter picker', out: 'S · M · Q' },
  { href: '/words-that-start-with', name: 'Word lists', out: '5 letters, starts with Z' },
  { href: '/tools/random-phone-number-generator', name: 'Fake phone numbers', out: '+1 (212) 555-0147' },
];

const POPULAR_LINKS = [
  { href: '/tools/decision-maker', label: 'Easy decision maker' },
  { href: '/blog/how-to-generate-random-phone-numbers', label: 'How to generate random phone numbers' },
  { href: '/blog/understanding-phone-number-formats', label: 'Phone number formats by country' },
  { href: '/tools/random-word-generator/5-letter', label: 'Random 5-letter word generator' },
  { href: '/blog/how-to-scan-qr-code', label: 'How to scan a QR code' },
  { href: '/blog/fun-facts-about-chile', label: 'Fun facts about Chile' },
  { href: '/tools/random-number-generator', label: 'Random number generator' },
  { href: '/tools/random-word-generator', label: 'Random word generator' },
  { href: '/words-that-end-in', label: 'Words that end in any letter' },
  { href: '/blog/icebreaker-questions', label: '200+ icebreaker questions' },
];

const liveCount =tools.filter((t) => !t.comingSoon).length;

export const metadata: Metadata = pageMetadata({
  title: 'Randomyl: Free Random Generators for Games, Class and Tests',
  description: 'Free random generators for game night, class and testing. Pick a letter, split teams, draw a dare or make a fake phone number. No sign-up.',
  path: '/',
  absoluteTitle: true,
});

export default function Home() {
  const posts = getAllPosts().slice(0, 4);
  const searchIndex = buildSearchIndex();

  return (
    <>
      <JsonLd data={[websiteJsonLd(), orgJsonLd()]} />
      {/* HERO */}
      <header className="hero-a">
        <div className="wrap">
          <div className="eyebrow">
            <span className="dot">●</span> {liveCount} FREE GENERATORS &nbsp;·&nbsp; NO
            SIGN-UP &nbsp;·&nbsp; WORKS ON YOUR PHONE
          </div>
          <div className="hero-grid">
            <h1 className="display">
              Randomyl <span className="accentword"><em>picks,</em></span>
              <br />
              so you don&apos;t have to.
            </h1>
            <div className="hero-aside">
              <p className="lede">
                Randomyl is {liveCount} free random generators for the small calls.
                Teams for gym class. A letter for Scattergories. A dare for the
                brave one. A fake phone number for the QA ticket. Press the
                button, get on with your day.
              </p>
              <QuickRoll />
            </div>
          </div>
          <nav className="quick-tiles" aria-label="Popular generators">
            {QUICK_TILES.map((t) => (
              <Link key={t.href} className="qt" href={t.href}>
                <span className="qt-out">{t.out}</span>
                <span className="qt-name">{t.name}</span>
              </Link>
            ))}
          </nav>
          <div className="entropy" aria-hidden="true">
            Q · team&nbsp;3 · +1&nbsp;(212)&nbsp;555·0147 · <b>lighthouse</b> ·
            Chile · truth:&nbsp;worst&nbsp;haircut? · #C9321A · <b>yes</b> ·
            7 · meadow · would&nbsp;you&nbsp;rather&nbsp;fly? · 🦊 · <b>kernel</b> ·
            words&nbsp;with&nbsp;Z · 42 · Oslo · dare:&nbsp;sing&nbsp;it · horizon
          </div>
        </div>
      </header>

      {/* TOOLS */}
      <ToolSearch index={searchIndex}>
        <ToolsList />
      </ToolSearch>

      {/* STRIP */}
      <section className="strip">
        <div className="wrap">
          <h3>
            Game night in <span className="accentword">ten minutes</span>?
          </h3>
          <Link className="btn btn-accent" href="/tools/truth-or-dare-generator">
            Start with truth or dare <span className="arr">→</span>
          </Link>
        </div>
      </section>

      {/* POSTS */}
      <section className="posts-a">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">Guides and lists</h2>
            <Link className="link-arrow" href="/blog">
              All guides →
            </Link>
          </div>
          {posts.length > 0 ? (
            <div className="posts-list">
              {posts.map((post) => (
                <PostRow key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="lede" style={{ marginTop: 24 }}>
              No recent posts found.
            </p>
          )}
          <h3 className="text-xl font-semibold mt-12 mb-4">Popular picks</h3>
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 text-lg">
            {POPULAR_LINKS.map((l) => (
              <li key={l.href}>
                <Link className="underline underline-offset-4" href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
