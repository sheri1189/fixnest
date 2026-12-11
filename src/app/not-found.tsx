import { Wrench } from 'lucide-react';
import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/Chrome';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ink text-text">
      <SiteHeader />
      <main className="grid min-h-[70vh] place-items-center px-5 pt-24 text-center">
        <div>
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-amber/15 text-amber"><Wrench className="h-8 w-8" aria-hidden /></span>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight">Page not found</h1>
          <p className="mt-3 text-soft">This page is not here, but your repairs are still on track.</p>
          <Link href="/" className="btn-amber mt-8 inline-flex h-12 items-center rounded-full px-7">Back to home</Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
