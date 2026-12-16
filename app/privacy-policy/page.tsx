import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { JsonLd, breadcrumbJsonLd } from '@/lib/jsonld';
import { EmailLink } from '@/components/email-link';
import { LEGAL_ENTITY, LEGAL_PLACE } from '@/lib/site';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Privacy Policy',
    description: "How Randomyl handles data: Google AdSense ads and cookies, Google Analytics, Cloudflare logs, AI tool prompts sent to OpenAI, and how to opt out.",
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
        <p><em>Last updated: December 16, 2026</em></p>
        <p>Randomyl is a set of free random generators run by {LEGAL_ENTITY}, {LEGAL_PLACE} (&quot;we&quot;, &quot;us&quot;). You don&apos;t need an account, and we don&apos;t ask for your name or email to use any tool. This page explains what data moves when you visit, who gets it, and how you can opt out.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Ads from Google AdSense</h2>
        <p>This site shows ads from Google AdSense. Google is the ad vendor.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</li>
          <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the internet.</li>
          <li>You can opt out of personalized advertising by visiting <a href="https://adssettings.google.com">Google Ads Settings</a>. You can also opt out of some third-party vendors&apos; use of cookies for personalized advertising at <a href="https://www.aboutads.info">www.aboutads.info</a>.</li>
          <li>If you opt out, you still see ads. They just aren&apos;t based on your past visits.</li>
        </ul>
        <p>How Google uses data from partner sites: <a href="https://policies.google.com/technologies/partner-sites">https://policies.google.com/technologies/partner-sites</a></p>
        <p><strong>Visitors in the EEA, the UK and Switzerland.</strong> A consent message from Google asks for your choice before cookies are used for ads. You can change your choice later from the same message.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Analytics</h2>
        <p>We use Google Analytics 4 to count visits and see which tools people use. It sets cookies and records things like pages viewed, rough location, device and browser. You can block it with <a href="https://tools.google.com/dlpage/gaoptout">Google&apos;s opt-out add-on</a>, and every tool still works. Cloudflare, which serves the site, also runs cookieless Web Analytics and keeps standard request logs (IP address, time, page).</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">What you type into a tool</h2>
        <p>Most generators run in your browser and send nothing to us. The four AI-assisted ones (phone number, noun, Bible verse and QR code) send your prompt to our server, which passes it to OpenAI to make the result. We don&apos;t store these prompts. OpenAI keeps API requests for up to 30 days for abuse monitoring and does not use them to train its models. Don&apos;t type personal details into them.</p>
        <p><strong>Email.</strong> If you email us, we keep your message and address only to reply.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Where data is processed</h2>
        <p>Data is processed in Canada and the United States by our vendors (Google, Cloudflare, OpenAI).</p>
        <p>In the EEA and UK we rely on your consent for ad and analytics cookies, and on our legitimate interest to run and protect the site.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">What we don&apos;t do</h2>
        <p>We don&apos;t sell or rent personal data, and we don&apos;t ask for your name to use any tool.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Cookies and Do Not Track</h2>
        <p>Cookies on this site come from Google: Google Analytics, and Google AdSense once ads load. You can block or delete them in your browser, and every tool still works. We don&apos;t respond to Do Not Track signals, because there is no common standard for them.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Your choices and rights</h2>
        <p>You can use the opt-outs above at any time. You can ask us what data we hold about you, or ask us to delete it. Email us and we&apos;ll reply within 30 days.</p>
        <h2 id="us-states" className="text-2xl font-semibold mt-6 mb-3">California and other US states</h2>
        <p>California and other US state residents: we do not sell personal data. Ad cookies may count as sharing; use the &quot;Do Not Sell or Share&quot; link in the footer to opt out.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Children</h2>
        <p>Randomyl isn&apos;t aimed at children under 13, and we don&apos;t knowingly collect their data.</p>
        <h2 className="text-2xl font-semibold mt-6 mb-3">Changes and contact</h2>
        <p>If this policy changes, we update the date at the top of this page. Questions: <EmailLink />.</p>
        </div>
      </section>
    </>
  );
} 