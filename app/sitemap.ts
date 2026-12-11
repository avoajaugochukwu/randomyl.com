import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/posts'
import { baseUrl } from './metadata';
import { tools } from './config/tools';
import { variantHubs } from './config/toolVariants';

// Last real content change for pages that are not blog posts. Bump when their copy or data changes.
const PAGES_UPDATED = '2026-12-09';

const staticRoutes = ['', '/blog', '/about', '/tools', '/words-that-start-with', '/words-that-end-in'];
const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string) => ({ url: `${baseUrl}${path}`, lastModified: PAGES_UPDATED });
  return [
    ...staticRoutes.map(page),
    ...getAllPosts().map((post) => ({ url: `${baseUrl}/blog/${post.slug}`, lastModified: new Date(post.lastModified) })),
    ...tools.filter((t) => !t.comingSoon).map((t) => page(`/tools/${t.route}`)),
    ...variantHubs.flatMap((hub) => hub.variants.filter((v) => !v.noindex).map((v) => page(`/tools/${hub.hubRoute}/${v.slug}`))),
    ...letters.map((c) => page(`/words-that-start-with/${c}`)),
    ...letters.map((c) => page(`/words-that-end-in/${c}`)),
  ];
}
