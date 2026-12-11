'use client';
import clsx from 'clsx';
import { CheckCircle2, ClipboardCheck, HandCoins, Hammer, MessageSquareText, Sparkles, Star, UserCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const EVENTS = [
  { icon: MessageSquareText, title: 'Request created', by: 'Emily · Unit 101', note: '“Water is leaking from the bathroom ceiling.” 2 photos attached.', status: 'New', tone: 'bg-ink-4 text-soft' },
  { icon: Sparkles, title: 'Triaged as Urgent · Plumbing', by: 'FixNest', note: 'Matched “leaking” and “ceiling”. Respond within 4 hours.', status: 'Triaged', tone: 'bg-teal/10 text-teal' },
  { icon: UserCheck, title: 'Assigned to a plumber', by: 'Sarah (manager)', note: 'Suggested by skill, rating and current workload.', status: 'Assigned', tone: 'bg-amber/10 text-amber' },
  { icon: Hammer, title: 'Accepted · estimate $180', by: 'Reliable Rooter Plumbing', note: 'Property limit is $250, so no extra approval is needed.', status: 'In progress', tone: 'bg-amber/10 text-amber' },
  { icon: ClipboardCheck, title: 'Work completed', by: 'Reliable Rooter Plumbing', note: 'Marked done with a note and an after photo.', status: 'Done', tone: 'bg-amber/15 text-amber' },
  { icon: Star, title: 'Confirmed and rated', by: 'Emily · Unit 101', note: 'Tenant confirms the fix and rates the work 5 of 5.', status: 'Closed', tone: 'bg-ink-4 text-soft' },
];

/** Plays one request through its whole life. Sample data. */
export function Timeline() {
  const [n, setN] = useState(1);
  const [run, setRun] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setN(EVENTS.length); return; }
    const io = new IntersectionObserver(([e]) => setRun(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(EVENTS.length); return; }
    const t = setInterval(() => setN((v) => (v >= EVENTS.length + 1 ? 1 : v + 1)), 1700);
    return () => clearInterval(t);
  }, [run]);
  const shown = Math.min(n, EVENTS.length);
  const cur = EVENTS[shown - 1];
  return (
    <div ref={ref} className="glass-strong overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div><p className="text-xs font-bold text-faint">#1046 · Riverside Lofts · 2B</p><p className="font-bold">Bathroom ceiling leak</p></div>
        <span key={cur.status} className={clsx('pop-in rounded-full px-3 py-1 text-xs font-bold', cur.tone)}>{cur.status}</span>
      </div>
      <ol className="relative space-y-0 px-5 py-6">
        <span className="absolute bottom-10 left-[2.35rem] top-10 w-px bg-line-2" aria-hidden />
        {EVENTS.map((e, i) => {
          const on = i < shown;
          return (
            <li key={e.title} className={clsx('relative flex gap-4 pb-6 transition-all duration-500 last:pb-0', on ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-25')}>
              <span className={clsx('relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-500', on ? 'border-amber bg-amber text-white' : 'border-line-2 bg-ink-3 text-faint')}>
                {i === shown - 1 && run && <span className="ping absolute inset-0 rounded-full bg-amber/40" aria-hidden />}
                <e.icon className="relative h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0 pt-0.5">
                <p className="text-sm font-bold">{e.title}</p>
                <p className="text-xs text-muted">{e.by}</p>
                <p className="mt-1 text-sm leading-relaxed text-soft">{e.note}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="flex items-center gap-2 border-t border-line bg-ink-2 px-5 py-3 text-xs text-muted"><CheckCircle2 className="h-3.5 w-3.5 text-amber" aria-hidden /> Sample request. Every real request keeps a timeline like this.</p>
    </div>
  );
}
