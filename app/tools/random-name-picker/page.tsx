import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import Link from 'next/link';
import DecisionMaker from '../decision-maker/DecisionMaker';
import Hero from '@/components/common/Hero';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Random Name Picker',
  description: 'Random name picker: paste a list of names and pull one at random. Remove the winner and draw again. Free, for classes, giveaways and teams.',
  path: '/tools/random-name-picker',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Random Name Picker',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  url: `${baseUrl}/tools/random-name-picker`,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function RandomNamePickerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Random Name Picker"
        description="This random name picker pulls one name from your list. Paste a class roll, a list of entrants or your team, then click Pick a name."
        tag="Generator · Names"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Random Name Picker' }]}
      />
      <section className="wrap" id="app">
        <DecisionMaker preset={{ mode: 'names' }} />
      </section>
      <section className="wrap" style={{ maxWidth: 720, margin: '40px auto' }}>
        <h2 className="h2">How to use the name picker</h2>
        <ol className="feature-list">
          <li>Paste your names, one per line. Commas split names too, so write &quot;Maya Lee&quot;, not &quot;Lee, Maya&quot;.</li>
          <li>Choose how many names to pull.</li>
          <li>Click Pick a name.</li>
          <li>Want to draw again without repeats? Click &quot;Remove this and pick again&quot;. The winner leaves the list.</li>
        </ol>

        <h2 className="h2" style={{ marginTop: 28 }}>Who it helps</h2>
        <p>
          <strong>Teachers.</strong> Call on a student without playing favorites. Paste the roll once, then remove each
          name after it is picked so every child gets a turn before anyone goes twice.
        </p>
        <p>
          <strong>Giveaways.</strong> Paste your entrants and draw one or several winners. Each name has the same
          chance, and one batch never repeats a name. Keep the list open on screen so people can see it is fair.
        </p>
        <p>
          <strong>Teams and meetings.</strong> Pick who goes first, who presents, or who gets the dull job. Need whole
          groups instead? Use the <Link href="/tools/random-team-generator">random team generator</Link>.
        </p>

        <h2 className="h2" style={{ marginTop: 28 }}>Is it fair?</h2>
        <p>
          Yes. It shuffles the list with your browser&apos;s random number function and takes the first names.
          Nothing you paste leaves your device. Duplicates count as separate entries, so a name listed twice has two
          chances.
        </p>
        <p>
          Picking between things, not people? The <Link href="/tools/decision-maker">decision maker</Link> does the
          same job for any list of options.
        </p>
      </section>
      <ToolDescription toolKey="namepicker" />
      <OtherTools current="namepicker" />
    </>
  );
}
