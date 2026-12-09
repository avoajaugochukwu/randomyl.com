import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import Link from 'next/link';
import LetterGenerator from './LetterGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Random Letter Generator: A to Z Letter Picker',
  description: 'Pick a random letter from A to Z, or a whole set. Vowels, consonants or Scattergories letters, exclude any letter, no repeats. Free alphabet picker.',
  path: '/tools/random-letter-generator',
});

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Random Letter Generator',
  applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
  url: `${baseUrl}/tools/random-letter-generator`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function LetterGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Random Letter Generator"
        description="This random letter generator picks letters from A to Z. Use the whole alphabet, vowels, consonants or Scattergories letters, and skip any letter you don't want. Free, no sign-up."
        tag="Generator · Words & Language"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Letter Generator' }]}
      />
      <section className="wrap" id="app">
        <LetterGenerator />
      </section>
      <section className="wrap">
        <div className="word-group">
          <h2 className="h2">How to use the random letter generator</h2>
          <ol>
            <li>Set <strong>How many letters</strong>. One for a game round, up to 50 for a drill or a test string.</li>
            <li>Pick a <strong>letter set</strong>: the whole alphabet, vowels, consonants, or Scattergories letters.</li>
            <li>Type any letters you want to skip into <strong>Exclude letters</strong>, like QXZ.</li>
            <li>Turn on <strong>No repeats</strong> if each letter should come up once. Turn on <strong>Join as one string</strong> to get KQTRB instead of K, Q, T, R, B.</li>
            <li>Press <strong>Generate</strong>, then <strong>Copy</strong>. Press Generate again for a new draw.</li>
          </ol>
        </div>
        <div className="word-group">
          <h2 className="h2">Random letter for Scattergories</h2>
          <p className="prose-intro">
            Scattergories gives each round one letter and a list of categories. Every answer has to start
            with that letter. The game&apos;s letter die leaves out Q, U, V, X, Y and Z, so the Scattergories
            set here draws from the other 20. Turn on No repeats and set the count to the number of rounds,
            and you get a full game&apos;s letters with no letter used twice.
          </p>
        </div>
        <div className="word-group">
          <h2 className="h2">What people use a random letter for</h2>
          <ul>
            <li><strong>Word games:</strong> Scattergories, Stop (also called Tutti Frutti or Basta), hangman and the alphabet game on a road trip.</li>
            <li><strong>Class:</strong> a letter of the day, phonics practice with the Aa option, or a spelling bee where each word must start with the drawn letter.</li>
            <li><strong>Writing and drawing:</strong> name a character, start a story, or draw three things that start with the letter.</li>
            <li><strong>Test data:</strong> a short random string of letters for a form field or a sample code. Don&apos;t use it for passwords; use a password manager for those.</li>
          </ul>
        </div>
        <p className="prose-intro">
          Looking for words instead of single letters? Browse{' '}
          <Link href="/words-that-start-with">words that start with every letter (A–Z)</Link>,
          grouped by length for Wordle, Scrabble, and word games.
        </p>
      </section>
      <ToolDescription toolKey="letter" />
      <FAQList type="letter" />
      <OtherTools current="letter" />
    </>
  );
}
