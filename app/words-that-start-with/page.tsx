import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import Hero from '@/components/common/Hero';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';
import { INDEXED_START_LETTERS } from '@/lib/wordListIndex';
import { wordsByLetter } from './wordsByLetter';

export const metadata: Metadata = pageMetadata({
  title: 'Word Lists: Words That Start With L, M and Y',
  description: 'Common English words that start with L, M and Y, grouped by length from 3 letters up. For Wordle, Scrabble, crosswords, word games and writing.',
  path: '/words-that-start-with',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Word Lists by First Letter',
  description: 'Common English word lists for the letters L, M and Y, grouped by length.',
  url: `${baseUrl}/words-that-start-with`,
  isPartOf: { '@type': 'WebSite', name: 'Randomyl', url: baseUrl },
};

export default function WordsHubPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Word Lists by First Letter"
        description="Common English words that start with L, M and Y, grouped by length. Handy for Wordle, Scrabble and crosswords."
        tag="Word Lists · Words & Language"
        crumb={[
          { label: 'Home', href: '/' },
          { label: 'Tools', href: '/tools' },
          { label: 'Word Lists' },
        ]}
      />

      <section className="wrap">
        <p className="prose-intro">
          Pick a letter and get common English words that start with it, sorted by length. Each list
          runs from 3-letter words up to 9 letters and longer, so you can jump straight to the size you
          need. Wordle players use them to plan an opening guess, like a 5-letter word starting with M.
          Scattergories and Boggle players use them when a round lands on a hard letter such as Y.
          Teachers hand them out for alphabet and spelling work, and writers use them for
          alliteration and name ideas. Every letter page also has a button that deals one random word,
          which makes a quick warm-up for a class or a party game. The lists keep to everyday words, so
          you will not find obscure Scrabble-only entries. All of them are free and work on phones.
        </p>
        <div className="letter-grid">
          {INDEXED_START_LETTERS.map((c) => {
            const count = wordsByLetter[c]?.length ?? 0;
            return (
              <Link key={c} href={`/words-that-start-with/${c}`} className="letter-card">
                <span className="letter-card-letter">{c.toUpperCase()}</span>
                <span className="letter-card-count">{count} words</span>
              </Link>
            );
          })}
        </div>

        <p className="prose-intro">
          Looking for a random word instead of a list? Try the{' '}
          <Link href="/tools/random-word-generator">random word generator</Link>, or spin up a random
          letter to start a fresh round with the{' '}
          <Link href="/tools/random-letter-generator">random letter generator</Link>.
        </p>
      </section>

      <OtherTools current="letter" />
    </>
  );
}
