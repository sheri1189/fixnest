'use client';
import clsx from 'clsx';
import { Activity, MessageSquareText, Sparkles, UserCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const ICONS = { message: MessageSquareText, sparkles: Sparkles, user: UserCheck, activity: Activity };
export interface Step { icon: keyof typeof ICONS; title: string; text: string }

/** Four steps on a timeline. The line draws itself, steps light up in order, then the highlight keeps cycling. */
export function HowSteps({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState(-1); // how many steps have been reached
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setLit(steps.length - 1); return; }
    // intro: light each step in sequence, then loop the highlight
    let n = lit;
    const t = setInterval(() => {
      n = Math.min(steps.length - 1, n + 1);
      setLit(n);
      setActive((a) => (n < steps.length - 1 ? n : (a + 1) % steps.length));
    }, n < steps.length - 1 ? 650 : 2600);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, lit >= steps.length - 1]);

  const shown = hover ?? active;

  return (
    <ol ref={root} className="relative mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {/* connector line (desktop) */}
      <div className="pointer-events-none absolute left-[27px] top-[27px] hidden h-px bg-line-2 lg:block" style={{ right: 'calc((100% - 72px) / 4 - 27px)' }} aria-hidden>
        <div className="h-full origin-left bg-gradient-to-r from-amber to-[#f5a524] shadow-[0_0_12px_rgba(242,162,58,0.8)] transition-transform duration-[900ms] ease-out" style={{ transform: `scaleX(${lit < 0 ? 0 : Math.min(1, lit / (steps.length - 1))})` }} />
      </div>

      {steps.map((s, i) => {
        const Icon = ICONS[s.icon];
        const reached = i <= lit;
        const on = reached && shown === i;
        return (
          <li key={s.title} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
            className={clsx('relative transition duration-700', reached ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-30')}>
            {/* node */}
            <div className="relative z-10 mx-auto flex h-[54px] w-[54px] items-center justify-center lg:mx-0 lg:ml-0">
              {on && <span className="mic-ring absolute inset-0 rounded-full bg-amber/40" aria-hidden />}
              <span className={clsx('relative grid h-[54px] w-[54px] place-items-center rounded-full border transition duration-500',
                on ? 'scale-110 border-amber bg-amber text-[#04150d] shadow-[0_0_30px_rgba(242,162,58,0.6)]' : reached ? 'border-amber/60 bg-ink-3 text-amber' : 'border-line-2 bg-ink-3 text-muted')}>
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className={clsx('absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] font-extrabold transition', reached ? 'bg-amber text-[#04150d]' : 'bg-ink-4 text-muted')}>{i + 1}</span>
            </div>
            {/* card */}
            <div className={clsx('glass relative mt-5 h-[calc(100%-74px)] p-6 transition duration-500', on ? '-translate-y-1 !border-amber/50 shadow-[0_20px_50px_-20px_rgba(242,162,58,0.45)]' : '')}>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              <span className={clsx('absolute bottom-0 left-6 h-[2px] rounded-full bg-gradient-to-r from-amber to-transparent transition-all duration-700', on ? 'w-[calc(100%-3rem)] opacity-100' : 'w-0 opacity-0')} aria-hidden />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
