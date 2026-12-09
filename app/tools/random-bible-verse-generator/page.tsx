import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import BibleVerseGenerator from './BibleVerseGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
export const metadata: Metadata = pageMetadata({
  title: 'Random Bible Verse Generator',
  description: 'Generate random Bible verses by theme, book, or category. Perfect for daily devotionals, study, and spiritual inspiration.',
  path: '/tools/random-bible-verse-generator',
});

export default function BibleVersePage() {
  return (
    <>
      <Hero
        title="Random Bible Verse Generator"
        description="This random Bible verse generator finds verses for devotionals, study or a hard day. Ask for a theme, a book or a feeling and get matching verses."
        tag="Generator · Faith & Study"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Bible Verse Generator' }]}
      />
      <section className="wrap" id="app">
        <BibleVerseGenerator />
      </section>
      <ToolDescription toolKey="bible" />
      <FAQList type="bible" />
      <OtherTools current="bible" />
    </>
  );
} 