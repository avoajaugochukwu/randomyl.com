import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import TeamGenerator from './TeamGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import ToolVariants from '@/components/tools/ToolVariants';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Random Team Generator: Split Names into Teams',
  description: 'Paste a list of names and split them into fair random teams or groups in one click. Team sizes stay even. Free team picker for class, sports and game night.',
  path: '/tools/random-team-generator',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Random Team Generator',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  url: `${baseUrl}/tools/random-team-generator`,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function TeamGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Random Team Generator"
        description="This random team generator splits your list of names into fair teams in seconds. Re-shuffle as often as you like. Free, no sign-up."
        tag="Generator · Groups & Picking"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Team Generator' }]}
      />
      <section className="wrap" id="app">
        <TeamGenerator />
      </section>
      <ToolVariants hubRoute="random-team-generator" />
      <ToolDescription toolKey="team" />
      <FAQList type="team" />
      <OtherTools current="team" />
    </>
  );
}
