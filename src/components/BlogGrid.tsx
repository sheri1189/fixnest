'use client';
import clsx from 'clsx';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { CATEGORIES, fmtPostDate, type Post } from '@/lib/blog';

export function BlogGrid({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<string>('All');
  const shown = cat === 'All' ? posts : posts.filter((p) => p.category === cat);
  const [lead, ...rest] = shown;
  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1" role="tablist" aria-label="Filter articles">
        {['All', ...CATEGORIES].map((c) => (
          <button key={c} role="tab" aria-selected={c === cat} onClick={() => setCat(c)}
            className={clsx('shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition', c === cat ? 'border-amber bg-amber text-[#04150d]' : 'border-line-2 text-soft hover:border-amber/60 hover:text-text')}>{c}</button>
        ))}
      </div>

      {lead && (
        <Link href={`/blog/${lead.slug}`} className="glass-strong group mt-8 grid gap-6 p-7 transition hover:border-amber/40 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <span className="rounded-full bg-amber/15 px-3 py-1 text-xs font-bold text-amber">{lead.category}</span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight group-hover:text-amber sm:text-4xl">{lead.title}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-soft">{lead.excerpt}</p>
          </div>
          <div className="flex items-center justify-between text-sm text-muted lg:flex-col lg:items-end lg:gap-8">
            <span>{fmtPostDate(lead.date)} · {lead.minutes} min read</span>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-amber text-[#04150d] transition group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" aria-hidden /></span>
          </div>
        </Link>
      )}

      <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="glass group flex h-full flex-col p-6 transition hover:-translate-y-1.5 hover:border-amber/40">
              <span className="w-fit rounded-full bg-amber/15 px-3 py-1 text-xs font-bold text-amber">{p.category}</span>
              <h3 className="mt-5 flex-1 text-xl font-bold leading-snug group-hover:text-amber">{p.title}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{p.excerpt}</p>
              <p className="mt-5 flex justify-between text-xs text-faint"><span>{fmtPostDate(p.date)}</span><span>{p.minutes} min read</span></p>
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-10 text-muted">No articles in this topic yet.</p>}
    </div>
  );
}
