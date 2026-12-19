import Link from 'next/link';
import { FAQItem } from '@/components/common/faq/FAQItem';
import type { VariantGuide as Guide } from '@/app/config/toolVariants';

export default function VariantGuide({ guide }: { guide: Guide }) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };

  return (
    <>
      <section className="about">
        <div className="wrap">
          <h2 className="h2">{guide.heading}</h2>
          {guide.body.map((p) => (
            <p key={p} style={{ marginTop: 18, maxWidth: '70ch' }}>{p}</p>
          ))}
          <h3 style={{ marginTop: 28, fontWeight: 600, fontSize: 18 }}>Ways to use it</h3>
          <ul style={{ marginTop: 12, paddingLeft: 20, listStyle: 'disc', maxWidth: '70ch' }}>
            {guide.useCases.map((u) => (
              <li key={u.title} style={{ marginTop: 8 }}>
                <strong>{u.title}.</strong> {u.text}
              </li>
            ))}
          </ul>
          {guide.links && (
            <p style={{ marginTop: 18, maxWidth: '70ch' }}>
              Related:{' '}
              {guide.links.map((l, i) => (
                <span key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                  {i < guide.links!.length - 1 ? ', ' : '.'}
                </span>
              ))}
            </p>
          )}
        </div>
      </section>
      <section className="about" style={{ paddingTop: 'clamp(40px,5vw,64px)' }}>
        <div className="wrap">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
          <h2 className="h2" style={{ marginBottom: 18 }}>Frequently asked questions</h2>
          <div className="faq-list">
            {guide.faq.map(({ q, a }) => (
              <FAQItem key={q} question={q} answer={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
