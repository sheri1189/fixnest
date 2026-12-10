import { Plus } from 'lucide-react';

export type QA = { q: string; a: string };

export function Faq({ items, tone = 'dark' }: { items: QA[]; tone?: 'dark' | 'paper' }) {
  const paper = tone === 'paper';
  return (
    <div className={paper ? 'divide-y divide-cream-line rounded-3xl border border-cream-line bg-white/60' : 'divide-y divide-line rounded-3xl border border-line bg-white/[0.02]'}>
      {items.map((x, i) => (
        <details key={x.q} className="faq group px-5 sm:px-7" {...(i === 0 ? { open: true } : {})}>
          <summary className="flex items-center justify-between gap-4 py-5 text-left">
            <span className="text-base font-bold sm:text-lg">{x.q}</span>
            <span className={`faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform duration-300 ${paper ? 'bg-cream-ink/10 text-cream-ink' : 'bg-amber/15 text-amber'}`}><Plus className="h-4 w-4" aria-hidden /></span>
          </summary>
          <div className="faq-body"><div><p className={`pb-6 leading-relaxed ${paper ? 'text-cream-soft' : 'text-soft'}`}>{x.a}</p></div></div>
        </details>
      ))}
    </div>
  );
}
