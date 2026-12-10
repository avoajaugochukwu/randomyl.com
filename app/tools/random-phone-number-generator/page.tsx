// random-phone-number-generator

import { pageMetadata } from '@/lib/seo';
import { FAQList } from "@/components/common/faq/FAQList";
import Hero from "@/components/common/Hero";
import PhoneNumberGenerator from './PhoneNumberGenerator';
import { Metadata } from 'next';
import Link from 'next/link';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
// User should be able to enter details manually in separate input fields
// or
// user can use ai and describe what they want
// ask how many numbers they want to generate

export const metadata: Metadata = pageMetadata({
  title: 'Random Phone Number Generator: Fake Numbers for Testing',
  description: 'Make fake phone numbers in any country\'s format for QA tests and mock data. Placeholders only, never for sign-ups or calls. Free.',
  path: '/tools/random-phone-number-generator',
});


export default function RandomPhoneNumberGenerator() {
  return (
    <>
      <Hero
        title="Random Phone Number Generator"
        description="This random phone number generator makes valid-format phone numbers for any country or area code. Built for QA, mock data, and development."
        tag="Generator · Testing & Data"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Phone Number Generator' }]}
      />
      <section className="wrap" id="app">
        <PhoneNumberGenerator />
      </section>
      <ToolDescription toolKey="phone" />
      <section className="wrap">
        <p>
          More: <Link href="/blog/how-to-generate-random-phone-numbers">how to generate random phone numbers</Link> by hand or code,{' '}
          <Link href="/blog/understanding-phone-number-formats">phone number formats</Link> by country, and{' '}
          <Link href="/blog/is-it-legal-to-use-a-random-phone-number-generator">is a random phone number generator legal</Link>.
        </p>
      </section>
      <FAQList type="phone" />
      <OtherTools current="phone" />
    </>
  );
}
