import type { Metadata } from 'next';
import { baseUrl } from '@/app/metadata';

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  absoluteTitle?: boolean;
  noindex?: boolean;
};

const ogImage = { url: `${baseUrl}/opengraph-image`, width: 1200, height: 630, alt: 'Randomyl: free random generators' };

export function pageUrl(path: string): string {
  return path === '/' ? baseUrl : `${baseUrl}${path}`;
}

export function pageMetadata({ title, description, path, type = 'website', absoluteTitle = false, noindex = false }: PageMetaInput): Metadata {
  const url = pageUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | Randomyl`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: { title: fullTitle, description, url, type, siteName: 'Randomyl', locale: 'en_US', images: [ogImage] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [ogImage.url] },
  };
}
