import { MetadataRoute } from 'next'
import { AI_TRAINING } from '@/lib/site'
import { baseUrl } from './metadata'

const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'CCBot', 'Google-Extended', 'Applebot-Extended'];
const SEARCH_BOTS = ['Googlebot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot', 'Applebot', 'ChatGPT-User', 'Claude-User', 'Perplexity-User'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      ...SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: ['/api/'] })),
      ...TRAINING_BOTS.map((userAgent) => (AI_TRAINING === "allow" ? { userAgent, allow: '/' } : { userAgent, disallow: '/' })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
