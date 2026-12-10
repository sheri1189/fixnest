import type { MetadataRoute } from 'next';
import { POSTS } from '@/lib/blog';
import { SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/blog', '/support', '/privacy', '/terms'].map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.6 }));
  const posts = POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.date, changeFrequency: 'yearly' as const, priority: 0.7 }));
  return [...pages, ...posts];
}
