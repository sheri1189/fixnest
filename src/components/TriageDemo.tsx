'use client';
import clsx from 'clsx';
import { AlertTriangle, Check, Clock, MessageSquareText, Sparkles, UserCheck } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { triageLite, type Urgency } from '@/lib/triage-lite';

const EXAMPLES = [
  'I can smell gas near the stove and it is getting stronger',
  'Kitchen sink is leaking under the cabinet and the floor is wet',
  'AC is not cooling, it is very hot in the bedroom',
  'Small scratch on the wall paint, no rush',
  'Living room outlet is sparking when I plug in the kettle',
];

const TONE: Record<Urgency, { label: string; cls: string }> = {
  emergency: { label: 'Emergency', cls: 'bg-red/15 text-red' },
  urgent: { label: 'Urgent', cls: 'bg-teal/15 text-teal' },
  normal: { label: 'Normal', cls: 'bg-amber/15 text-amber' },
  low: { label: 'Low', cls: 'bg-white/10 text-soft' },
};

export function TriageDemo() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto mode: type an example, hold it, move to the next. Stops as soon as the visitor types.
  useEffect(() => {
    if (!auto || !visible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(EXAMPLES[idx]); return; }
    const sample = EXAMPLES[idx];
    const timers: ReturnType<typeof setTimeout>[] = [];
    setText('');
    for (let i = 1; i <= sample.length; i++) timers.push(setTimeout(() => setText(sample.slice(0, i)), 500 + i * 32));
    timers.push(setTimeout(() => setIdx((n) => (n + 1) % EXAMPLES.length), 500 + sample.length * 32 + 4600));
    return () => timers.forEach(clearTimeout);
  }, [idx, auto, visible]);

  const res = useMemo(() => triageLite(text), [text]);
  const tone = res ? TONE[res.urgency] : null;

  return (
    <div ref={root} className="glass-strong relative overflow-hidden p-4 sm:p-6 lg:p-8">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 glow-amber" aria-hidden />

      <div className="no-scrollbar relative -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Demo examples">
        {['Gas smell', 'Leaking sink', 'AC down', 'Minor repair', 'Sparking outlet'].map((c, i) => (
          <button key={c} role="tab" aria-selected={i === idx} onClick={() => { setAuto(false); setIdx(i); setText(EXAMPLES[i]); }}
            className={clsx('shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition', i === idx ? 'border-amber bg-amber text-[#04150d]' : 'border-line-2 text-soft hover:border-amber/60 hover:text-text')}>
            {c}
          </button>
        ))}
      </div>

      <div className="relative mt-6 grid gap-5 lg:grid-cols-2">
        {/* tenant writes */}
        <div className="rounded-3xl border border-line bg-ink/60 p-5 sm:p-7">
          <p className="eyebrow flex items-center gap-2"><MessageSquareText className="h-3.5 w-3.5" aria-hidden /> A tenant writes</p>
          <label className="sr-only" htmlFor="demo-text">Describe a maintenance problem</label>
          <textarea id="demo-text" value={text} rows={4} maxLength={220}
            onChange={(e) => { setAuto(false); setText(e.target.value); }}
            onFocus={() => setAuto(false)}
            placeholder="Describe a problem, like a text message…"
            className="mt-5 w-full resize-none rounded-2xl border border-line bg-ink-3 p-4 text-[1.15rem] font-medium leading-snug text-text outline-none transition placeholder:text-faint focus:border-amber sm:text-[1.3rem]" />
          <p className="mt-3 text-xs text-faint">{auto ? 'Watch it work, or click the box and type your own problem.' : 'Try anything: “toilet is blocked”, “locked out”, “roaches in the kitchen”.'}</p>
        </div>

        {/* fixnest does */}
        <div className="rounded-3xl border border-line bg-ink/60 p-5 sm:p-7">
          <p className="eyebrow flex items-center gap-2"><Sparkles className="h-3.5 w-3.5" aria-hidden /> FixNest does</p>
          <div className="mt-5 min-h-[15rem]" aria-live="polite">
            {!res && <p className="text-sm text-faint">Waiting for a message…</p>}
            {res && tone && (
              <div key={res.category + res.urgency} className="pop-in space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={clsx('inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold', tone.cls)}>
                    {res.urgency === 'emergency' && <AlertTriangle className="h-4 w-4" aria-hidden />}{tone.label}
                  </span>
                  <span className="rounded-full border border-line-2 px-3 py-1.5 text-sm font-semibold text-soft">{res.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted"><Clock className="h-4 w-4" aria-hidden /> Respond in {res.target}</span>
                </div>
                <ul className="space-y-1.5 rounded-2xl border border-line bg-ink-3 p-4 text-sm">
                  {res.reasons.map((r) => <li key={r} className="flex items-start gap-2 text-soft"><Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />{r}</li>)}
                </ul>
                {res.vendor && (
                  <div className="flex items-center gap-3 rounded-2xl bg-amber/10 p-3.5 text-sm">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber/20 text-amber"><UserCheck className="h-4 w-4" aria-hidden /></span>
                    <p className="text-soft"><span className="font-semibold text-text">Suggested technician: </span>{res.vendor}</p>
                  </div>
                )}
                {res.urgency === 'emergency' && <p className="rounded-2xl border border-red/30 bg-red/10 p-3.5 text-sm text-soft">Safety first: if anyone is in danger, call your local emergency number, then report it here.</p>}
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="relative mt-4 text-center text-xs text-faint">A simplified version of FixNest’s triage rules, with a sample team of technicians.</p>
    </div>
  );
}
