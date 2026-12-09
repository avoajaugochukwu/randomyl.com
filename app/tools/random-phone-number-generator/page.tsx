// random-phone-number-generator

import { pageMetadata } from '@/lib/seo';
import { FAQList } from "@/components/common/faq/FAQList";
import Hero from "@/components/common/Hero";
import PhoneNumberGenerator from './PhoneNumberGenerator';
import { Metadata } from 'next';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
// User should be able to enter details manually in separate input fields
// or
// user can use ai and describe what they want
// ask how many numbers they want to generate

export const metadata: Metadata = pageMetadata({
  title: 'Random Phone Number Generator',
  description: 'Generate random phone numbers with our AI-powered phone number generator. Perfect for developers, testers, and educators.',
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
      <FAQList type="phone" />
      <OtherTools current="phone" />
    </>
  );
}
