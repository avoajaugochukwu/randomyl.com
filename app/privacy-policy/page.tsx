import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/lib/jsonld';
import { EmailLink } from '@/components/email-link';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Privacy Policy',
    description: "How Randomyl handles data: Google Analytics, Cloudflare logs, AI tool prompts sent to OpenAI, and what we never do with your information.",
    path: '/privacy-policy',
  }),
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }])} />
      <header className="page-head">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>Privacy
          </div>
          <h1 className="display">Privacy Policy</h1>
        </div>
      </header>
      <section className="wrap" style={{ paddingBottom: 'clamp(40px,6vw,72px)' }}>
        <div className="legal">
        <p><em>Last updated: December 9, 2026</em></p>
        <p>Randomyl is a set of free random generators. You don&apos;t need an account, and we don&apos;t ask for your name or email to use any tool. This page explains the little data that does move when you visit.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">What we collect</h2>
        <p><strong>Analytics.</strong> We use Google Analytics 4 to count visits and see which tools people use. It sets cookies and records things like pages viewed, rough location, device and browser. Google explains how it uses this data at <a href="https://www.google.com/policies/privacy/partners/">google.com/policies/privacy/partners/</a>. Cloudflare, which serves the site, also runs cookieless Web Analytics and keeps standard request logs (IP address, time, page).</p>
        <p><strong>What you type into a tool.</strong> Most generators run in your browser and send nothing to us. The AI-assisted ones (phone number, noun, object, Bible verse and QR code) send your prompt to our server, which passes it to OpenAI to make the result. We don&apos;t store these prompts. Don&apos;t type personal details into them.</p>
        <p><strong>Email and the contact form.</strong> If you email us or use the contact form, we keep your message and address only to reply. The form uses Cloudflare Turnstile to block spam.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">What we don&apos;t do</h2>
        <p>We don&apos;t sell or rent personal data. We don&apos;t run ads. We don&apos;t build profiles of visitors.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Cookies and Do Not Track</h2>
        <p>The only cookies come from Google Analytics. You can block them in your browser or with Google&apos;s opt-out add-on, and every tool still works. We don&apos;t respond to Do Not Track signals, because there is no common standard for them.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Children</h2>
        <p>Randomyl isn&apos;t aimed at children under 13, and we don&apos;t knowingly collect their data.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Changes and contact</h2>
        <p>If this policy changes, we update the date at the top of this page. Questions: <EmailLink />.</p>
        </div>
      </section>
    </>
  );
} 