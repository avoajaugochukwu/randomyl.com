import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import NounGenerator from './NounGenerator';
import NounGuide from './NounGuide';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';

export const metadata: Metadata = pageMetadata({
  title: 'Random Noun Generator',
  description: 'Generate random nouns by type and theme: concrete, abstract, collective, proper or compound. Each one comes with a short meaning. Free, no sign-up.',
  path: '/tools/random-noun-generator',
});

export default function NounGeneratorPage() {
  return (
    <>
      <Hero
        title="Random Noun Generator"
        description="This random noun generator makes nouns for creative writing, lessons or test data: concrete, abstract, proper or themed."
        tag="Generator · Writing & Content"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Noun Generator' }]}
      />
      <section className="wrap" id="app">
        <NounGenerator />
      </section>
      <NounGuide />
      <ToolDescription toolKey="noun" />
      <FAQList type="noun" />
      <OtherTools current="noun" />
    </>
  );
} 