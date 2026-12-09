import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import Hero from '@/components/common/Hero';
import ToolsList from '@/components/tools/ToolsList';
import ToolSearch from '@/components/tools/ToolSearch';
import { tools } from '@/app/config/tools';
import { buildSearchIndex } from '@/lib/search';

const liveCount = tools.filter((t) => !t.comingSoon).length;

export const metadata: Metadata = pageMetadata({
  title: `Free Online Random Generators (${liveCount} Tools)`,
  description: `All ${liveCount} free random generators in one place: letters, numbers, teams, countries, questions, truth or dare and fake phone numbers. No sign-up.`,
  path: '/tools',
});

export default function ToolsPage() {
  const searchIndex = buildSearchIndex();
  return (
    <>
      <Hero
        title="The Generators"
        description="Every Randomyl tool in one place: pick one, tune it, and roll. Free, instant, and no sign-up required."
        tag={`Tools · ${liveCount} live`}
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools' }]}
      />
      <ToolSearch index={searchIndex}>
        <ToolsList />
      </ToolSearch>
    </>
  );
}
