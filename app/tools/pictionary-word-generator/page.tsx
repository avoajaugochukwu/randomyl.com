import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import PictionaryGenerator from './PictionaryGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import ToolVariants from '@/components/tools/ToolVariants';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Pictionary Word Generator',
  description: 'Free Pictionary and charades word generator. Get random words by difficulty (easy, medium, hard) for kids and adults. No sign-up, perfect for game night.',
  path: '/tools/pictionary-word-generator',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Pictionary Word Generator',
  applicationCategory: 'GameApplication',
  operatingSystem: 'Any',
  url: `${baseUrl}/tools/pictionary-word-generator`,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function PictionaryGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Pictionary Word Generator"
        description="This Pictionary word generator gives random words for Pictionary and charades, easy for kids or hard for adults. Free and ready for game night."
        tag="Generator · Games & Fun"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Pictionary Generator' }]}
      />
      <section className="wrap" id="app">
        <PictionaryGenerator />
      </section>
      <ToolVariants hubRoute="pictionary-word-generator" />
      <ToolDescription toolKey="pictionary" />
      <FAQList type="pictionary" />
      <OtherTools current="pictionary" />
    </>
  );
}
