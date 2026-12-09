import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import QuestionGenerator from './QuestionGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Random Question Generator for Groups and Games',
  description: 'Get random questions to ask: icebreakers, deep questions, funny questions and conversation starters. Free question generator for class, dates and parties.',
  path: '/tools/random-question-generator',
});

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Random Question Generator',
  applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
  url: `${baseUrl}/tools/random-question-generator`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function QuestionGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Random Question Generator"
        description="This random question generator gives conversation starters, icebreakers and deep questions for groups, classrooms and games. Free, no sign-up."
        tag="Generator · Fun & Social"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Question Generator' }]}
      />
      <section className="wrap" id="app">
        <QuestionGenerator />
      </section>
      <ToolDescription toolKey="question" />
      <FAQList type="question" />
      <OtherTools current="question" />
    </>
  );
}
