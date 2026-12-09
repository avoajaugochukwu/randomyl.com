import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import CharacterNameGenerator from './CharacterNameGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Character Name Generator',
  description: 'Free character name generator for stories and games. Generate fantasy or realistic character names by style and gender. Great for writers, RPGs, and worldbuilding.',
  path: '/tools/character-name-generator',
});

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Character Name Generator',
  applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
  url: `${baseUrl}/tools/character-name-generator`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function CharacterNameGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Character Name Generator"
        description="This character name generator makes fantasy or realistic names for stories and games, by style and gender. Free and instant, for writers and RPGs."
        tag="Generator · Names & Writing"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Character Name Generator' }]}
      />
      <section className="wrap" id="app">
        <CharacterNameGenerator />
      </section>
      <ToolDescription toolKey="charname" />
      <FAQList type="charname" />
      <OtherTools current="charname" />
    </>
  );
}
