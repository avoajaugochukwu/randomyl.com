import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import SentenceGenerator from './SentenceGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Random Sentence Generator',
  description: 'Free random sentence generator. Generate complete random sentences for writing prompts, brainstorming, typing practice, and language learning.',
  path: '/tools/random-sentence-generator',
});

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Random Sentence Generator',
  applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
  url: `${baseUrl}/tools/random-sentence-generator`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function SentenceGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Random Sentence Generator"
        description="This random sentence generator writes complete, varied sentences for writing prompts, brainstorming and language practice. Fresh every time."
        tag="Generator · Words & Language"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Sentence Generator' }]}
      />
      <section className="wrap" id="app">
        <SentenceGenerator />
      </section>
      <ToolDescription toolKey="sentence" />
      <FAQList type="sentence" />
      <OtherTools current="sentence" />
    </>
  );
}
