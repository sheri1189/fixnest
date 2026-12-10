import type { Metadata } from 'next';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, Clock, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteFooter, SiteHeader } from '@/components/Chrome';
import { Reveal } from '@/components/Motion';
import { StoreButtons } from '@/components/StoreButtons';
import { fmtPostDate, GENERAL_NOTE, getPost, POSTS, related, slugify, type Block } from '@/lib/blog';
import { SITE } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: 'article', publishedTime: post.date },
  };
}

function Body({ b }: { b: Block }) {
  switch (b.t) {
    case 'h2': return <h2 id={slugify(b.text)} className="mt-14 scroll-mt-28 text-2xl font-extrabold tracking-tight sm:text-3xl">{b.text}</h2>;
    case 'p': return <p className="mt-5 text-[1.05rem] leading-[1.8] text-soft">{b.text}</p>;
    case 'ul': return <ul className="mt-5 list-disc space-y-2.5 pl-6 text-[1.05rem] leading-relaxed text-soft marker:text-amber">{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case 'ol': return <ol className="mt-5 list-decimal space-y-2.5 pl-6 text-[1.05rem] leading-relaxed text-soft marker:font-bold marker:text-amber">{b.items.map((i) => <li key={i}>{i}</li>)}</ol>;
    case 'note': return (
      <aside className="mt-8 flex gap-4 rounded-2xl border border-amber/30 bg-amber/10 p-5">
        <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber" aria-hidden />
        <div><p className="font-bold">{b.title}</p><p className="mt-1 text-sm leading-relaxed text-soft">{b.text}</p></div>
      </aside>
    );
    case 'table': return (
      <div className="scroll-thin mt-7 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[480px] border-collapse text-left text-sm">
          <thead><tr className="bg-white/[0.05]">{b.head.map((h, i) => <th key={i} scope="col" className="px-4 py-3 font-bold">{h}</th>)}</tr></thead>
          <tbody>{b.rows.map((r, i) => <tr key={i} className="border-t border-line">{r.map((c, j) => j === 0 ? <th key={j} scope="row" className="px-4 py-3 font-bold">{c}</th> : <td key={j} className="px-4 py-3 text-soft">{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const toc = post.body.filter((b): b is Extract<Block, { t: 'h2' }> => b.t === 'h2');
  const more = related(post);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    author: { '@type': 'Organization', name: 'FixNest' },
    publisher: { '@type': 'Organization', name: 'FixNest' },
  };
  return (
    <div className="min-h-screen bg-ink text-text">
      <SiteHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <section className="grain relative overflow-hidden px-5 pb-12 pt-32">
          <div className="pointer-events-none absolute -right-40 -top-20 h-[460px] w-[460px] glow-amber opacity-50" aria-hidden />
          <div className="relative mx-auto max-w-3xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-amber hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> All articles</Link>
            <Reveal><span className="mt-7 inline-flex rounded-full bg-amber/15 px-3 py-1 text-xs font-bold text-amber">{post.category}</span></Reveal>
            <Reveal delay={60}><h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">{post.title}</h1></Reveal>
            <Reveal delay={120}><p className="mt-5 text-lg leading-relaxed text-soft">{post.excerpt}</p></Reveal>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted"><span>By the FixNest team</span><span>{fmtPostDate(post.date)}</span><span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden /> {post.minutes} min read</span></p>
          </div>
        </section>

        <article className="px-5 pt-6">
          <div className="mx-auto max-w-3xl">
            <div className="glass p-6">
              <p className="eyebrow">Key takeaways</p>
              <ul className="mt-4 space-y-3">
                {post.takeaways.map((t) => <li key={t} className="flex gap-3 text-sm leading-relaxed"><Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden /><span>{t}</span></li>)}
              </ul>
            </div>

            {toc.length > 2 && (
              <nav aria-label="In this article" className="mt-6 rounded-2xl border border-line p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-muted">In this article</p>
                <ol className="mt-3 space-y-2 text-sm">{toc.map((h) => <li key={h.text}><a href={`#${slugify(h.text)}`} className="font-semibold text-soft hover:text-amber">{h.text}</a></li>)}</ol>
              </nav>
            )}

            <div>{post.body.map((b, i) => <Body key={i} b={b} />)}</div>

            <div className="mt-14 flex gap-3 rounded-2xl border border-line bg-white/[0.03] p-4 text-sm text-muted"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-faint" aria-hidden /><p>{GENERAL_NOTE}</p></div>

            <div className="grain relative mt-14 overflow-hidden rounded-3xl border border-line-2 bg-gradient-to-br from-[#0f3b2a] to-ink-3 p-8 text-center sm:p-10">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Log it by saying it</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-soft">FixNest turns a tenant’s message into a triaged request, assigns the right technician and keeps everyone on the same timeline.</p>
              <StoreButtons className="mt-7 justify-center" />
            </div>

            <section className="mt-20" aria-labelledby="more">
              <h2 id="more" className="text-2xl font-extrabold">Keep reading</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                {more.map((p) => (
                  <li key={p.slug}><Link href={`/blog/${p.slug}`} className="glass group flex h-full flex-col p-5 transition hover:-translate-y-1 hover:border-amber/40">
                    <span className="text-xs font-bold text-amber">{p.category}</span>
                    <span className="mt-2 flex-1 font-bold leading-snug group-hover:text-amber">{p.title}</span>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber">Read <ArrowRight className="h-3.5 w-3.5" aria-hidden /></span>
                  </Link></li>
                ))}
              </ul>
            </section>
          </div>
        </article>
        <div className="h-28" />
      </main>
      <SiteFooter />
    </div>
  );
}
