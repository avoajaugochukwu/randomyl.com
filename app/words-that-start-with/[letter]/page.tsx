import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Hero from '@/components/common/Hero';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';
import { commonWords } from '@/lib/wordCount';
import { letterUses } from '@/lib/letterUses';
import { INDEXED_START_LETTERS, isIndexedStartLetter } from '@/lib/wordListIndex';
import { wordsByLetter } from '../wordsByLetter';
import RandomWordPicker from '../RandomWordPicker';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

export function generateStaticParams() {
  return LETTERS.map((letter) => ({ letter }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ letter: string }> };

function lengthGroups(words: string[]) {
  const buckets: { label: string; words: string[] }[] = [];
  for (const len of [3, 4, 5, 6, 7, 8]) {
    const w = words.filter((x) => x.length === len);
    if (w.length) buckets.push({ label: `${len}-letter words`, words: w });
  }
  const longer = words.filter((x) => x.length >= 9);
  if (longer.length) buckets.push({ label: '9-letter words and longer', words: longer });
  return buckets;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { letter } = await params;
  const L = letter.toLowerCase();
  const words = wordsByLetter[L];
  if (!words) return {};
  const U = L.toUpperCase();
  return pageMetadata({
    title: `Words That Start With ${U}: ${words.length} Common ${words.length === 1 ? 'Word' : 'Words'}`,
    description: `${commonWords(words.length)} starting with ${U}, like ${words.filter((w) => w.length >= 4 && w.length <= 6).slice(0, 3).join(', ')}. Grouped by length from 3 to 8+ letters for Wordle, Scrabble and word games.`,
    path: `/words-that-start-with/${L}`,
    noindex: !isIndexedStartLetter(L),
  });
}

export default async function WordsStartingWithPage({ params }: Props) {
  const { letter } = await params;
  const L = letter.toLowerCase();
  const words = wordsByLetter[L];
  if (!words) notFound();
  const U = L.toUpperCase();
  const url = `${baseUrl}/words-that-start-with/${L}`;
  const groups = lengthGroups(words);
  const { intent, uses } = letterUses(words, U, 'start with');
  const five = words.filter((w) => w.length === 5);
  const sample = words.filter((w) => w.length >= 4 && w.length <= 6).slice(0, 6).join(', ');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Words That Start With ${U}`,
    description: `A list of ${words.length} common English ${words.length === 1 ? 'word' : 'words'} that start with the letter ${U}.`,
    url,
    isPartOf: { '@type': 'WebSite', name: 'Randomyl', url: baseUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title={`Words That Start With ${U}`}
        description={`Words that start with ${U}: ${words.length} common English ${words.length === 1 ? 'one' : 'ones'}${sample ? `, like ${sample}` : ''}. Grouped by length for word games, Wordle openers, Scrabble, and writing.`}
        tag="Word Lists · Words & Language"
        crumb={[
          { label: 'Home', href: '/' },
          { label: 'Word Lists', href: '/words-that-start-with' },
          { label: `Starting with ${U}` },
        ]}
      />

      <section className="wrap">
        <nav className="az-nav" aria-label="Browse words by starting letter">
          {INDEXED_START_LETTERS.map((c) => (
            <Link
              key={c}
              href={`/words-that-start-with/${c}`}
              className={c === L ? 'az-link is-active' : 'az-link'}
            >
              {c.toUpperCase()}
            </Link>
          ))}
        </nav>

        <RandomWordPicker words={words} letter={L} />

        <p className="prose-intro">
          There are plenty of everyday words that start with <strong>{U}</strong>. Below are{' '}
          <strong>{words.length}</strong> common ones, sorted into groups by how many letters they
          have so you can quickly find the right fit, a short 3-letter answer, a 5-letter Wordle
          opener, or a longer word for Scrabble and crosswords. Want a single pick at random? Use the
          button above, or the{' '}
          <Link href="/tools/random-word-generator">random word generator</Link>.
        </p>

        <section className="word-group">
          <h2 className="h2">What these {U} words are good for</h2>
          <p>{intent}</p>
          <ul>
            {uses.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </section>

        {groups.map((g) => (
          <section key={g.label} className="word-group">
            <h2 className="h2">
              {g.label} that start with {U}
            </h2>
            <p className="word-list">
              {g.words.map((w, i) => (
                <span key={w}>
                  {w}
                  {i < g.words.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>
          </section>
        ))}

        <section className="word-group">
          <h2 className="h2">Using these words in games</h2>
          <ul>
            <li>
              <strong>Wordle:</strong> the 5-letter list above is a great place to find a strong
              opening guess that starts with {U}.
            </li>
            <li>
              <strong>Scrabble &amp; Words With Friends:</strong> longer words score more: scan the
              7- and 8-letter groups for high-value plays.
            </li>
            <li>
              <strong>Word games for kids:</strong> the 3- and 4-letter words are ideal for spelling
              practice and early readers.
            </li>
            <li>
              Need a random letter to start a new round? Try the{' '}
              <Link href="/tools/random-letter-generator">random letter generator</Link>.
            </li>
          </ul>
        </section>

        <section className="word-group">
          <h2 className="h2">Frequently asked questions</h2>
          <h3>How many words start with the letter {U}?</h3>
          <p>
            English has thousands of words beginning with {U}, including rare and technical terms.
            This page lists {words.length} of the most common, everyday words that start with {U}, 
            the ones you are most likely to actually use.
          </p>
          <h3>What is a good 5-letter word that starts with {U}?</h3>
          <p>
            Check the 5-letter group above for options. Five-letter words that start with {U} make
            handy Wordle starting guesses.
          </p>
          <h3>What are some 5 letter words that start with {U}?</h3>
          <p>
            {five.length > 0
              ? `This list has ${five.length}: ${five.join(', ')}.`
              : `This list has no 5-letter words that start with ${U}.`}{' '}
            For random picks, use the{' '}
            <Link href="/tools/random-word-generator/5-letter">random 5 letter word generator</Link>.
          </p>
          <h3>What are the words beginning with {U}?</h3>
          <p>
            The groups above list {words.length} common words beginning with {U}, sorted by length from 3
            letters up. Use the random word button to pick one.
          </p>
          <h3>Where can I get a random word that starts with {U}?</h3>
          <p>
            Tap the “Random word starting with {U}” button above for an instant pick from this list,
            or open the{' '}
            <Link href="/tools/random-word-generator">random word generator</Link> for more options.
          </p>
        </section>
      </section>

      <OtherTools current="letter" />
    </>
  );
}
