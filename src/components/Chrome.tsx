'use client';
import { Menu, Wrench, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SITE } from '@/lib/site';
import { Logo } from './Logo';
import { ScrollBar, Spotlight } from './Motion';

const NAV = [
  { href: '/#how', label: 'How it works' },
  { href: '/#features', label: 'Features' },
  { href: '/#roles', label: 'Who it is for' },
  { href: '/blog', label: 'Blog' },
  { href: '/#faq', label: 'FAQ' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const on = () => setStuck(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <ScrollBar />
      <Spotlight />
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${stuck || open ? 'border-b border-line bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent'}`}>
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5">
          <Link href="/" aria-label="FixNest home" onClick={() => setOpen(false)}><Logo /></Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((n) => <Link key={n.href} href={n.href} className="rounded-full px-4 py-2 text-sm font-semibold text-soft transition hover:bg-white/5 hover:text-text">{n.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/#download" className="btn-amber hidden h-11 items-center gap-2 rounded-full px-5 text-sm sm:inline-flex"><Wrench className="h-4 w-4" aria-hidden /> Get FixNest</Link>
            <button onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-full border border-line-2 lg:hidden">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="mx-auto max-w-6xl border-t border-line bg-ink px-5 pb-8 pt-4 lg:hidden" aria-label="Mobile">
            <ul className="space-y-1">
              {NAV.map((n) => <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3.5 text-lg font-semibold text-soft hover:bg-white/5">{n.label}</Link></li>)}
            </ul>
            <Link href="/#download" onClick={() => setOpen(false)} className="btn-amber mt-5 flex h-13 w-full items-center justify-center gap-2 rounded-full py-3.5 text-base"><Wrench className="h-5 w-5" aria-hidden /> Get FixNest</Link>
          </nav>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-2 px-5 pb-10 pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">Maintenance requests for landlords, property managers, tenants and technicians. Report it, triage it, fix it, with everyone on the same page.</p>
          <a href={`mailto:${SITE.email}`} className="mt-5 inline-block text-sm font-semibold text-amber hover:underline">{SITE.email}</a>
        </div>
        <nav aria-label="Product">
          <p className="eyebrow !text-faint">Product</p>
          <ul className="mt-4 space-y-2.5 text-sm text-soft">
            <li><Link href="/#how" className="hover:text-amber">How it works</Link></li>
            <li><Link href="/#features" className="hover:text-amber">Features</Link></li>
            <li><Link href="/#roles" className="hover:text-amber">Who it is for</Link></li>
            <li><Link href="/#download" className="hover:text-amber">Download</Link></li>
          </ul>
        </nav>
        <nav aria-label="Learn">
          <p className="eyebrow !text-faint">Learn</p>
          <ul className="mt-4 space-y-2.5 text-sm text-soft">
            <li><Link href="/blog" className="hover:text-amber">Blog</Link></li>
            <li><Link href="/#faq" className="hover:text-amber">FAQ</Link></li>
            <li><Link href="/support" className="hover:text-amber">Support</Link></li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="eyebrow !text-faint">Legal</p>
          <ul className="mt-4 space-y-2.5 text-sm text-soft">
            <li><Link href="/privacy" className="hover:text-amber">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-amber">Terms of service</Link></li>
            <li><Link href="/support#delete" className="hover:text-amber">Delete your account</Link></li>
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row">
        <p>© {new Date().getFullYear()} FixNest. All rights reserved.</p>
        <p>Built by <a href={SITE.builtByUrl} target="_blank" rel="noopener" className="font-semibold text-muted hover:text-amber">{SITE.builtBy}</a></p>
      </div>
    </footer>
  );
}
