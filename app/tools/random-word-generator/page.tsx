import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import WordGenerator from './WordGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import ToolVariants from '@/components/tools/ToolVariants';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Random Word Generator',
  description: 'Free random word generator. Generate random English words by length or starting letter, one or many at a time. Great for games, brainstorming, writing prompts, and passwords.',
  path: '/tools/random-word-generator',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Random Word Generator',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  url: `${baseUrl}/tools/random-word-generator`,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function WordGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Random Word Generator"
        description="This random word generator gives English words you can filter by length or first letter, one or many at once. For word games, brainstorming and writing."
        tag="Generator · Words & Language"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Word Generator' }]}
      />
      <section className="wrap" id="app">
        <WordGenerator />
      </section>
      <ToolVariants hubRoute="random-word-generator" />
      <ToolDescription toolKey="word" />
      <FAQList type="word" />
      <OtherTools current="word" />
    </>
  );
}
