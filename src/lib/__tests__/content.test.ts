import { describe, expect, it } from 'vitest';
import { POSTS, getPost, sortedPosts, related, slugify } from '../blog';
import { FAQ } from '../faq';

describe('blog', () => {
  it('has unique slugs and valid fields', () => {
    const slugs = POSTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of POSTS) {
      expect(p.title.length).toBeGreaterThan(5);
      expect(p.body.length).toBeGreaterThan(3);
    }
  });
  it('finds posts and sorts newest first', () => {
    expect(getPost(POSTS[0].slug)).toBeDefined();
    const s = sortedPosts();
    for (let i = 1; i < s.length; i++) expect(s[i - 1].date >= s[i].date).toBe(true);
  });
  it('related never includes itself', () => {
    expect(related(POSTS[0]).some((p) => p.slug === POSTS[0].slug)).toBe(false);
  });
  it('slugify', () => expect(slugify('Hello, World!')).toBe('hello-world'));
});

describe('faq', () => {
  it('has answers', () => {
    expect(FAQ.length).toBeGreaterThanOrEqual(8);
    for (const f of FAQ) expect(f.a.length).toBeGreaterThan(10);
  });
});
