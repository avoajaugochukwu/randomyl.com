import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import Hero from '@/components/common/Hero';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';
import { wordsByLetter } from './wordsByLetter';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

export const metadata: Metadata = pageMetadata({
  title: 'Words That Start With Every Letter (A–Z Word Lists)',
  description: 'Browse common English words that start with each letter A to Z, grouped by length. Perfect for Wordle, Scrabble, crosswords, word games, and writing.',
  path: '/words-that-start-with',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Words That Start With Every Letter (A–Z)',
  description: 'Common English word lists for every letter of the alphabet, grouped by length.',
  url: `${baseUrl}/words-that-start-with`,
  isPartOf: { '@type': 'WebSite', name: 'Randomyl', url: baseUrl },
};

export default function WordsHubPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Words That Start With Every Letter"
        description="Words that start with every letter, A to Z. Pick a letter to see common English words grouped by length, handy for Wordle, Scrabble and crosswords."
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
          need. Wordle players use them to plan an opening guess, like a 5-letter word starting with S.
          Scattergories and Boggle players use them when a round lands on a hard letter such as K or
          Z. Teachers hand them out for alphabet and spelling work, and writers use them for
          alliteration and name ideas. Every letter page also has a button that deals one random word,
          which makes a quick warm-up for a class or a party game. The lists keep to everyday words, so
          you will not find obscure Scrabble-only entries. All of them are free and work on phones.
        </p>
        <div className="letter-grid">
          {LETTERS.map((c) => {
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
          Need the other end of the word? Browse{' '}
          <Link href="/words-that-end-in">words that end in each letter</Link>. Looking for a random
          word instead of a list? Try the{' '}
          <Link href="/tools/random-word-generator">random word generator</Link>, or spin up a random
          letter to start a fresh round with the{' '}
          <Link href="/tools/random-letter-generator">random letter generator</Link>.
        </p>
      </section>

      <OtherTools current="letter" />
    </>
  );
}
