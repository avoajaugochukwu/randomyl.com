import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import TeamGenerator from './TeamGenerator';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';
import ToolVariants from '@/components/tools/ToolVariants';
import { baseUrl } from '@/app/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Random Team Generator: Split Names into Teams',
  description: 'Paste names and split them into fair random teams. Choose the number of teams or people per team, and balance teams by skill. Free team picker.',
  path: '/tools/random-team-generator',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Random Team Generator',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  url: `${baseUrl}/tools/random-team-generator`,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function TeamGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero
        title="Random Team Generator"
        description="This random team generator splits your list of names into fair teams in seconds. Set the number of teams or the team size, and balance by skill if you want. Free, no sign-up."
        tag="Generator · Groups & Picking"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'Team Generator' }]}
      />
      <section className="wrap" id="app">
        <TeamGenerator />
      </section>
      <section className="wrap">
        <div className="word-group">
          <h2 className="h2">How to use the random team generator</h2>
          <ol>
            <li>Paste your names, one per line. Commas work too.</li>
            <li>Choose <strong>Split by</strong>: a number of teams, or a number of people per team.</li>
            <li>Want even teams on paper, not just even head counts? Tick <strong>Balance by skill</strong> and put a number after each name, like <code>Sam 4</code>.</li>
            <li>Press <strong>Generate teams</strong>. Don&apos;t like the draw? Press it again.</li>
            <li>Press <strong>Copy</strong> to paste the teams into a chat, a slide or a spreadsheet.</li>
          </ol>
        </div>
        <div className="word-group">
          <h2 className="h2">How skill balancing works</h2>
          <p className="prose-intro">
            Give each player a number for how good they are, for example 1 to 5. The generator sorts players
            from strongest to weakest, with ties in random order. It then gives each player to the team with the
            lowest skill total, while keeping head counts even. Each team card shows its total, so you can see the
            split is fair. Example: Ana 5, Ben 4, Cy 3, Dee 2 in two teams gives Ana with Dee (7) and Ben with Cy (7).
          </p>
        </div>
        <div className="word-group">
          <h2 className="h2">When to use a random team picker</h2>
          <ul>
            <li><strong>PE and sports practice:</strong> split a class or a pickup game so the same friends don&apos;t always end up together. Use skill balancing to stop one side from running away with it.</li>
            <li><strong>Group work in class:</strong> pick People per team and set it to 3 or 4 for project groups.</li>
            <li><strong>Quiz and game night:</strong> make two to six teams for trivia, charades or Pictionary.</li>
            <li><strong>Work meetings:</strong> mix people from different teams into breakout rooms for a workshop or icebreaker.</li>
          </ul>
        </div>
      </section>
      <ToolVariants hubRoute="random-team-generator" />
      <ToolDescription toolKey="team" />
      <FAQList type="team" />
      <OtherTools current="team" />
    </>
  );
}
