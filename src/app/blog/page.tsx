import type { Metadata } from 'next';
import { SiteFooter, SiteHeader } from '@/components/Chrome';
import { BlogGrid } from '@/components/BlogGrid';
import { Reveal } from '@/components/Motion';
import { sortedPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Plain-language guides for landlords, property managers, tenants and technicians on handling maintenance well.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-ink text-text">
      <SiteHeader />
      <main>
        <section className="grain relative overflow-hidden px-5 pb-10 pt-36">
          <div className="pointer-events-none absolute -right-32 -top-10 h-[480px] w-[480px] glow-amber opacity-50" aria-hidden />
          <div className="relative mx-auto max-w-6xl">
            <Reveal>
              <p className="eyebrow">The FixNest blog</p>
              <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[1.03] tracking-tight sm:text-6xl">Maintenance, <span className="serif-i grad-text text-[1.1em] font-normal">in plain words.</span></h1>
              <p className="mt-5 max-w-xl text-lg text-soft">Short, practical guides on triage, approvals, repeat problems and working well together.</p>
            </Reveal>
          </div>
        </section>
        <section className="px-5 pb-28 pt-6"><div className="mx-auto max-w-6xl"><BlogGrid posts={sortedPosts()} /></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
