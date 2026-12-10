import { SiteFooter, SiteHeader } from './Chrome';

export function DocPage({ eyebrow, title, intro, updated, children }: { eyebrow: string; title: string; intro?: string; updated?: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink text-text">
      <SiteHeader />
      <main className="px-5 pb-28 pt-36">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 text-lg leading-relaxed text-soft">{intro}</p>}
          {updated && <p className="mt-3 text-sm text-faint">Last updated {updated}</p>}
          <div className="mt-12 space-y-10">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function Sec({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 leading-[1.8] text-soft [&_a]:font-semibold [&_a]:text-amber [&_a:hover]:underline [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:marker:text-amber [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol]:marker:font-bold [&_ol]:marker:text-amber">{children}</div>
    </section>
  );
}
