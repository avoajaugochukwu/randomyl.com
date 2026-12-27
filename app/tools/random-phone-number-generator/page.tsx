import { pageMetadata } from '@/lib/seo';
import { FAQList } from "@/components/common/faq/FAQList";
import Hero from "@/components/common/Hero";
import PhoneNumberGenerator from './PhoneNumberGenerator';
import { Metadata } from 'next';
import Link from 'next/link';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';

export const metadata: Metadata = pageMetadata({
  title: 'Random Phone Number Generator: Generate Fake Phone Numbers',
  description: 'Generate fake phone numbers for the US, Canada, UK, Australia, France or Germany. Every number is reserved for fiction, so it never rings a real person.',
  path: '/tools/random-phone-number-generator',
  absoluteTitle: true,
});


export default function RandomPhoneNumberGenerator() {
  return (
    <>
      <Hero
        title="Random Phone Number Generator"
        description="Generate fake phone numbers that never ring a real person. Pick a country and a city, then copy up to 50 at once for tests, demos and scripts."
        tag="Generator · Testing & Data"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Phone Number Generator' }]}
      />
      <section className="wrap" id="app">
        <PhoneNumberGenerator />
      </section>
      <ToolDescription toolKey="phone" />
      <section className="wrap">
        <p>
          More: <Link href="/blog/how-to-generate-random-phone-numbers">how to generate a fake phone number</Link> by hand, in a sheet or in code,{' '}
          <Link href="/blog/understanding-phone-number-formats">phone number formats</Link> by country, and{' '}
          <Link href="/blog/is-it-legal-to-use-a-random-phone-number-generator">is a random phone number generator legal</Link>.
        </p>
      </section>
      <FAQList type="phone" />
      <OtherTools current="phone" />
    </>
  );
}
