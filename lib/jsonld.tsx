import { baseUrl } from '@/app/metadata';
import { pageUrl } from '@/lib/seo';

export type Crumb = { label: string; href?: string };

export function websiteJsonLd() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Randomyl', url: baseUrl };
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Randomyl',
    url: baseUrl,
    logo: `${baseUrl}/icon`,
    contactPoint: { '@type': 'ContactPoint', email: 'hello@randomyl.com', contactType: 'customer support' },
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: pageUrl(c.href) } : {}),
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
