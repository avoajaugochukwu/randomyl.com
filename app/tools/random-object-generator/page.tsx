import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import ObjectGenerator from './ObjectGenerator';
import Hero from '@/components/common/Hero';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import { FAQList } from '@/components/common/faq/FAQList';

export const metadata: Metadata = pageMetadata({
  title: 'Random Object Generator',
  description: 'Pick the properties and types, get random JavaScript objects as JSON-ready mock data. Fill API tests and demos without typing fixtures. Free.',
  path: '/tools/random-object-generator',
});

export default function ObjectGeneratorPage() {
  return (
    <>
      <Hero
        title="Random Object Generator"
        description="This random object generator builds JavaScript objects with the properties and types you ask for. For API tests, mock data and development."
        tag="Generator · Developers"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Object Generator' }]}
      />
      <section className="wrap" id="app">
        <ObjectGenerator />
      </section>
      <ToolDescription toolKey="object" />
      <FAQList type="object" />
      <OtherTools current="object" />
    </>
  );
} 