import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import Link from 'next/link';
import ObjectGenerator from './ObjectGenerator';
import Hero from '@/components/common/Hero';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import { FAQList } from '@/components/common/faq/FAQList';

export const metadata: Metadata = pageMetadata({
  title: 'Random Object Generator',
  description: 'Random object generator: get everyday things from a list of 200+, by category. Free prompts for drawing, Pictionary, charades and games.',
  path: '/tools/random-object-generator',
});

export default function ObjectGeneratorPage() {
  return (
    <>
      <Hero
        title="Random Object Generator"
        description="This random object generator picks everyday things, like a kettle, a stapler or a kite. Use it for drawing prompts, Pictionary and charades."
        tag="Generator · Games"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Object Generator' }]}
      />
      <section className="wrap" id="app">
        <ObjectGenerator />
      </section>
      <p className="wrap" style={{ textAlign: 'center', marginTop: 16 }}>
        Need words instead? Try the <Link href="/tools/pictionary-word-generator">Pictionary word generator</Link> or the <Link href="/tools/random-noun-generator">random noun generator</Link>.
      </p>
      <ToolDescription toolKey="object" />
      <FAQList type="object" />
      <OtherTools current="object" />
    </>
  );
} 