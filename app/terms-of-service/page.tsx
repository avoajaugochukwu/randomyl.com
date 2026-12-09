import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/lib/jsonld';
import { EmailLink } from '@/components/email-link';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Terms of Service',
    description: "The rules for using Randomyl: free for any use, fair-use limits, generated phone numbers for testing only, and no warranty on results.",
    path: '/terms-of-service',
  }),
  robots: { index: false, follow: true },
};

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Terms of Service' }])} />
      <header className="page-head">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>Terms
          </div>
          <h1 className="display">Terms of Service</h1>
        </div>
      </header>
      <section className="wrap" style={{ paddingBottom: 'clamp(40px,6vw,72px)' }}>
        <div className="legal">
        <p><em>Last updated: December 9, 2026</em></p>
        <p>These terms cover your use of randomyl.com. By using the site you agree to them.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Free to use</h2>
        <p>Every generator is free and needs no account. You can use what you generate for personal, classroom, testing or commercial work.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Use it fairly</h2>
        <p>Don&apos;t use Randomyl to break the law, to harass anyone, or to pass off a generated phone number, name or other detail as a real person&apos;s. Generated phone numbers are for testing, mock data and examples, not for signing up to services or calling strangers. Don&apos;t scrape the site at high volume or try to overload it.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">No guarantees</h2>
        <p>Results are random and some come from an AI model, so they can be wrong. Bible verses and facts should be checked against a trusted source before you rely on them. The site is provided &quot;as is&quot;, without any warranty, and we aren&apos;t liable for losses that come from using it.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Our content and links</h2>
        <p>The site&apos;s text, design and code belong to Randomyl. Links to other sites are for convenience; we don&apos;t control them.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Changes and contact</h2>
        <p>We may change these terms and will update the date above when we do. Questions: <EmailLink />.</p>
        </div>
      </section>
    </>
  );
} 