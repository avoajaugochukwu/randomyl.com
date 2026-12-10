import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import Link from 'next/link';
import TruthOrDareGenerator from './TruthOrDareGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Truth or Dare Generator',
  description: 'Free truth or dare generator. Random clean truth questions and dare challenges by difficulty: perfect for parties, sleepovers, and game night.',
  path: '/tools/truth-or-dare-generator',
});

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Truth or Dare Generator',
  applicationCategory: 'GameApplication', operatingSystem: 'Any',
  url: `${baseUrl}/tools/truth-or-dare-generator`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function TruthOrDareGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Truth or Dare Generator"
        description="This truth or dare generator picks clean truth questions and dare challenges by difficulty: truths only, dares only, or a mix. Ready for game night."
        tag="Generator · Games & Fun"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Truth or Dare' }]}
      />
      <section className="wrap" id="app">
        <TruthOrDareGenerator />
      </section>
      <section className="wrap">
        <p className="prose-intro">
          Read next: <Link href="/blog/truth-or-dare-questions">150+ truth or dare questions</Link>{' '}
          for when you want a full list to read from.
        </p>
      </section>
      <ToolDescription toolKey="truthordare" />
      <FAQList type="truthordare" />
      <OtherTools current="truthordare" />
    </>
  );
}
