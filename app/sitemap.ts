import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/posts'
import { START_LETTERS } from '@/lib/wordListIndex';
import { baseUrl } from './metadata';
import { tools } from './config/tools';
import { variantHubs } from './config/toolVariants';

// Last real content change for pages that are not blog posts. Bump when their copy or data changes.
const PAGES_UPDATED = '2026-12-19';

const staticRoutes = ['', '/blog', '/about', '/tools', '/words-that-start-with'];

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, updated = PAGES_UPDATED) => ({ url: `${baseUrl}${path}`, lastModified: updated });
  return [
    ...staticRoutes.map((path) => page(path)),
    ...getAllPosts().map((post) => ({ url: `${baseUrl}/blog/${post.slug}`, lastModified: new Date(post.lastModified) })),
    ...tools.filter((t) => !t.comingSoon).map((t) => page(`/tools/${t.route}`, t.updated)),
    ...variantHubs.flatMap((hub) => hub.variants.map((v) => page(`/tools/${hub.hubRoute}/${v.slug}`))),
    ...START_LETTERS.map((c) => page(`/words-that-start-with/${c}`)),
  ];
}
