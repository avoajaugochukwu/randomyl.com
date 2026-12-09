import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import CountryGenerator from './CountryGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Random Country Generator',
  description: 'Random country generator with all 195 countries, flags and capitals. Filter by continent or first letter, or play a flag quiz. Free, no sign-up.',
  path: '/tools/random-country-generator',
});

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Random Country Generator',
  applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
  url: `${baseUrl}/tools/random-country-generator`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function CountryGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Random Country Generator"
        description="This random country generator picks from all 195 countries, with flags and capital cities. Filter by continent or first letter, or hide the names for a flag quiz."
        tag="Generator · Geography & Travel"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Country Generator' }]}
      />
      <section className="wrap" id="app">
        <CountryGenerator />
      </section>
      <section className="wrap">
        <div className="word-group">
          <h2 className="h2">How to use the random country generator</h2>
          <ol>
            <li>Pick a <strong>Continent</strong>, or leave it on All continents.</li>
            <li>Pick a <strong>Starts with</strong> letter if you need a country that begins with, say, B. The list only shows letters that have a country.</li>
            <li>Set <strong>How many</strong>, from 1 to 20. You never get the same country twice in one draw.</li>
            <li>Tick <strong>Quiz mode</strong> to see only the flag. Guess, then tap Reveal for the name and capital.</li>
            <li>Press <strong>Generate Countries</strong>, then <strong>Copy</strong> to paste the names anywhere.</li>
          </ol>
        </div>
        <div className="word-group">
          <h2 className="h2">Which countries are in the list</h2>
          <p className="prose-intro">
            All 193 member states of the United Nations, plus its two observer states, Vatican City and
            Palestine. That makes 195. By continent: Africa 54, Asia 47, Europe 45, North America 23
            (Central America and the Caribbean count here), South America 12 and Oceania 14. A few countries sit
            on two continents, like Russia, Turkey and Kazakhstan; each one is filed under a single continent.
            Territories such as Greenland and Puerto Rico are not included.
          </p>
        </div>
        <div className="word-group">
          <h2 className="h2">Ideas for a random country</h2>
          <ul>
            <li><strong>Flag and capital quiz:</strong> turn on Quiz mode, draw 10, and score a point for each flag you name. Add a point for the capital.</li>
            <li><strong>The Atlas game:</strong> each player names a country that starts with the last letter of the one before. Stuck? Set Starts with to that letter.</li>
            <li><strong>School projects:</strong> draw one country per student for a report, so no two kids pick France.</li>
            <li><strong>Cook around the world:</strong> draw a country each week and cook one of its dishes.</li>
            <li><strong>Travel and writing:</strong> pick a dream trip, or set a story in a place you have never written about.</li>
          </ul>
        </div>
      </section>
      <ToolDescription toolKey="country" />
      <FAQList type="country" />
      <OtherTools current="country" />
    </>
  );
}
