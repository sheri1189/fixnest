'use client';
import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';

/** Fades and lifts its children into view once, when they scroll on screen. */
export function Reveal({ children, delay = 0, className, as: Tag = 'div', from = 'up' }: { children: React.ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'section' | 'article'; from?: 'up' | 'left' | 'right' | 'zoom' | 'blur' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }), { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Comp = Tag as 'div';
  return <Comp ref={ref} className={clsx('reveal', from !== 'up' && `reveal-${from}`, seen && 'in', className)} style={{ transitionDelay: `${delay}ms` }}>{children}</Comp>;
}

/** Counts up to a fixed, true number once visible. */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') { setN(to); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1300); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/** Thin amber progress bar that follows page scroll. */
export function ScrollBar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); if (ref.current) ref.current.style.transform = `scaleX(${p})`; };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="fixed inset-x-0 top-0 z-[60] h-[2px]" aria-hidden><div ref={ref} className="h-full origin-left scale-x-0 bg-gradient-to-r from-amber to-[#ff7a3c]" /></div>;
}


/** Moves its children slower/faster than the scroll for a gentle depth effect. */
export function Parallax({ children, speed = 0.08, className }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const mid = r.top + r.height / 2 - window.innerHeight / 2;
        el.style.transform = `translate3d(0, ${(-mid * speed).toFixed(1)}px, 0)`;
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [speed]);
  return <div ref={ref} className={className} style={{ willChange: 'transform' }}>{children}</div>;
}

/** Page-wide: lets any .glass card glow where the pointer is. Renders nothing. */
export function Spotlight() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return;
    let raf = 0;
    const on = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const t = (e.target as HTMLElement | null)?.closest?.('.glass') as HTMLElement | null;
        if (!t) return;
        const r = t.getBoundingClientRect();
        t.style.setProperty('--mx', `${e.clientX - r.left}px`);
        t.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener('pointermove', on, { passive: true });
    return () => { cancelAnimationFrame(raf); document.removeEventListener('pointermove', on); };
  }, []);
  return null;
}
