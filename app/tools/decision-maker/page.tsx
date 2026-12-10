import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import DecisionMaker from './DecisionMaker';
import DecisionGuide from './DecisionGuide';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import ToolVariants from '@/components/tools/ToolVariants';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Easy Decision Maker and Random Choice Generator',
  description: 'Easy decision maker and random choice generator: type your options and it picks one, or ask a yes-or-no question. Free, no sign-up.',
  path: '/tools/decision-maker',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Decision Maker',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  url: `${baseUrl}/tools/decision-maker`,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function DecisionMakerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Easy Decision Maker"
        description="This easy decision maker picks one of your options at random, or answers a yes-or-no question. A random choice generator that is fair, fast and free, with no sign-up."
        tag="Generator · Decisions"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Decision Maker' }]}
      />
      <section className="wrap" id="app">
        <DecisionMaker />
      </section>
      <ToolVariants hubRoute="decision-maker" />
      <DecisionGuide />
      <ToolDescription toolKey="decision" />
      <FAQList type="decision" />
      <OtherTools current="decision" />
    </>
  );
}
