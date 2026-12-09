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
  description: 'Pick a random letter from A to Z, or a whole set. Choose vowels or consonants, upper or lower case, no repeats. Free alphabet picker for word games.',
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
        description="This random letter generator picks letters from A to Z: uppercase or lowercase, the whole alphabet or just vowels or consonants. Free, no sign-up."
        tag="Generator · Words & Language"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Letter Generator' }]}
      />
      <section className="wrap" id="app">
        <LetterGenerator />
      </section>
      <section className="wrap">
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
