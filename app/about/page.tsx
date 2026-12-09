import { pageMetadata } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/lib/jsonld';
import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { EmailLink } from '@/components/email-link';

export const metadata: Metadata = pageMetadata({
  title: 'About Randomyl',
  description: 'Who makes Randomyl, who it is for, and how the generators work: most run in your browser, five use AI, all free with no sign-up.',
  path: '/about',
  absoluteTitle: true,
});

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <JsonLd data={breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'About' }])} />
      <div className="space-y-8">
        <div className="space-y-5">
          <span className="tag">About</span>
          <h1 className="display" style={{ fontSize: 'clamp(40px,6vw,76px)' }}>
            About Randomyl
          </h1>
          <p className="lede">
            Randomyl is a box of free random generators. Open one, press the
            button, get your letter, team, dare or test number. That&apos;s the
            whole idea.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Who it&apos;s for</h2>
          <ul className="feature-list">
            <li>
              <strong>Game-night hosts.</strong> <Link href="/tools/truth-or-dare-generator">Truth or dare</Link>,{' '}
              <Link href="/tools/would-you-rather-generator">would you rather</Link>,{' '}
              <Link href="/tools/trivia-questions-generator">trivia</Link> and{' '}
              <Link href="/tools/never-have-i-ever-generator">never have I ever</Link>, sorted by crowd.
            </li>
            <li>
              <strong>Teachers and coaches.</strong> <Link href="/tools/random-team-generator">Split a class into teams</Link>,{' '}
              <Link href="/tools/random-letter-generator">pick a letter</Link> or{' '}
              <Link href="/tools/random-number-generator">draw a number</Link> without anyone crying foul.
            </li>
            <li>
              <strong>Word-game players.</strong> Lists of{' '}
              <Link href="/words-that-start-with">words that start with</Link> and{' '}
              <Link href="/words-that-end-in">end in</Link> every letter, grouped by length for Wordle and Scrabble.
            </li>
            <li>
              <strong>Developers and testers.</strong> <Link href="/tools/random-phone-number-generator">Fake phone numbers</Link>{' '}
              in the right format and <Link href="/tools/random-object-generator">sample JSON objects</Link> for mock data.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mt-8">How the generators work</h2>
          <p className="text-lg">
            Most generators run in your browser. They pick from a fixed list (words,
            countries, questions, colors) using your browser&apos;s random number
            function, so nothing you type leaves your device. The word lists are
            checked against an English dictionary, and facts in the guides link to
            their sources, such as Britannica and Smithsonian.
          </p>
          <p className="text-lg">
            Five tools use AI: the phone number, noun, object, Bible verse and QR
            code generators. They send your prompt to OpenAI&apos;s gpt-4o-mini
            model and show what comes back. AI can get things wrong, so check Bible
            references and anything else that matters.
          </p>

          <h2 className="text-2xl font-semibold mt-8">Who runs it</h2>
          <p className="text-lg">
            Randomyl is a small independent site from{' '}
            <a href="https://bottta.com/" target="_blank" rel="noopener">bottta</a>.
            Guides on the blog carry the author&apos;s name and the date they were
            published. There are no ads and no accounts, and every generator is free.
          </p>

          <h2 className="text-2xl font-semibold mt-8">Found a mistake?</h2>
          <p className="text-lg">
            A wrong fact, a broken tool, or a word that shouldn&apos;t be on a list:
            email <EmailLink /> and
            we&apos;ll fix it.
          </p>

          <div className="mt-12 flex gap-4">
            <Button asChild size="lg">
              <Link href="/tools">Open a generator</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/blog">Read the guides</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
