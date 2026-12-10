import clsx from 'clsx';
import { Apple } from 'lucide-react';
import { SITE } from '@/lib/site';

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M4.5 2.6c-.3.2-.5.6-.5 1.1v16.6c0 .5.2.9.5 1.1l9.4-9.4z" fill="#35c68b" />
      <path d="m17.1 8.7-3.2 3.2-9.4-9.3c.3-.2.8-.2 1.3.1z" fill="#5cc8be" />
      <path d="m17.1 15.1-3.2-3.2 3.2-3.2 3.3 1.9c.9.5.9 1.4 0 1.9z" fill="#f2a23a" />
      <path d="m13.9 11.9 3.2 3.2-10.4 6.2c-.5.3-1 .3-1.3.1z" fill="#ef5b57" />
    </svg>
  );
}

function Btn({ href, store, icon }: { href: string; store: string; icon: React.ReactNode }) {
  const ready = Boolean(href);
  return (
    <a
      href={ready ? href : '#download'}
      {...(ready ? { rel: 'noopener', target: '_blank' } : {})}
      aria-label={ready ? `Get FixNest on ${store}` : `${store}: coming soon`}
      className="btn-ghost group relative inline-flex items-center gap-2.5 rounded-full px-5 py-3"
    >
      <span className="h-6 w-6 shrink-0">{icon}</span>
      <span className="text-[0.95rem] font-bold">{store}</span>
      {!ready && <span className="absolute -right-1.5 -top-2 rounded-full bg-amber px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#04150d]">Soon</span>}
    </a>
  );
}

export function StoreButtons({ className }: { className?: string }) {
  return (
    <div className={clsx('flex flex-wrap items-center gap-3', className)}>
      <Btn href={SITE.playUrl} store="Google Play" icon={<PlayIcon className="h-6 w-6" />} />
      <Btn href={SITE.iosUrl} store="App Store" icon={<Apple className="h-6 w-6" aria-hidden />} />
    </div>
  );
}
