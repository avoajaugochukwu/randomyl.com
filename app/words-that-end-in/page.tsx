import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import Hero from '@/components/common/Hero';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';
import { wordsByEnding } from './wordsByEnding';

const LETTERS = 'abcdefghijklmnoprstuvwxyz'.split(''); // no q: one word, 301s to the hub (lib/redirects.ts)

export const metadata: Metadata = pageMetadata({
  title: 'Words That End In Every Letter (A–Z Word Lists)',
  description: 'Browse common English words that end in each letter A to Z, grouped by length. Perfect for Wordle, Scrabble, crosswords, rhymes, and word games.',
  path: '/words-that-end-in',
  noindex: true,
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Words That End In Every Letter (A–Z)',
  description: 'Common English word lists for every ending letter of the alphabet, grouped by length.',
  url: `${baseUrl}/words-that-end-in`,
  isPartOf: { '@type': 'WebSite', name: 'Randomyl', url: baseUrl },
};

export default function WordsEndingHubPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Words That End In Every Letter"
        description="Words that end in every letter, A to Z. Pick a letter to see common English words grouped by length, handy for Wordle, Scrabble and rhymes."
        tag="Word Lists · Words & Language"
        crumb={[
          { label: 'Home', href: '/' },
          { label: 'Tools', href: '/tools' },
          { label: 'Word Lists' },
        ]}
      />

      <section className="wrap">
        <p className="prose-intro">
          Stuck on a Wordle where the last letter is green? Pick that letter below and get common
          English words that finish with it, sorted by length. A 5-letter word ending in E is a very
          different search from one ending in Y, and each page is built for that. Scrabble players use
          the same lists to hook a new word onto tiles already on the board. Writers use them to find a
          line ending that rhymes, and teachers use them for spelling drills like &quot;find three
          words that end in K.&quot; Every page has a button that picks one word at random, so a class
          or a game night never runs dry. Some endings are common. Plenty of words end in E, S or D.
          Others are rare. Q, J and V have only a handful of everyday words, so those pages say so
          instead of padding the list. All lists are free and work on phones.
        </p>
        <div className="letter-grid">
          {LETTERS.map((c) => {
            const count = wordsByEnding[c]?.length ?? 0;
            return (
              <Link key={c} href={`/words-that-end-in/${c}`} className="letter-card">
                <span className="letter-card-letter">{c.toUpperCase()}</span>
                <span className="letter-card-count">{count} words</span>
              </Link>
            );
          })}
        </div>

        <p className="prose-intro">
          Looking for the other end of the word? Browse{' '}
          <Link href="/words-that-start-with">words that start with every letter</Link>, grab a random
          word from the <Link href="/tools/random-word-generator">random word generator</Link>, or
          spin a fresh letter with the{' '}
          <Link href="/tools/random-letter-generator">random letter generator</Link>.
        </p>
      </section>

      <OtherTools current="letter" />
    </>
  );
}
