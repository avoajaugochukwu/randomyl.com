import type { Metadata } from 'next';
import { baseUrl } from '@/app/metadata';

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
};

export function pageUrl(path: string): string {
  return path === '/' ? baseUrl : `${baseUrl}${path}`;
}

export function pageMetadata({ title, description, path, type = 'website' }: PageMetaInput): Metadata {
  const url = pageUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { 'en-US': url, 'x-default': url } },
    openGraph: { title: `${title} | Randomyl`, description, url, type },
  };
}
