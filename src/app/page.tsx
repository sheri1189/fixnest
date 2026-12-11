import {
  AlertTriangle, ArrowRight, Building2, Home as HomeIcon, Users, Lock, Minus, BarChart3, Bell, Camera, Check, ClipboardCheck, FileClock, HandCoins, MessageSquareText, ShieldCheck, Sparkles, UserCheck, X, Zap,
} from 'lucide-react';
import Link from 'next/link';
import { Faq } from '@/components/Faq';
import { SiteFooter, SiteHeader } from '@/components/Chrome';
import { CountUp, Reveal } from '@/components/Motion';
import { Phone } from '@/components/Phone';
import { RoleTabs } from '@/components/RoleTabs';
import { StoreButtons } from '@/components/StoreButtons';
import { TriageDemo } from '@/components/TriageDemo';
import { Timeline } from '@/components/Timeline';
import { AnalyticsChart, CategoryMarquee } from '@/components/Visuals';
import { sortedPosts, fmtPostDate } from '@/lib/blog';
import { FAQ } from '@/lib/faq';
import { FACTS, SITE } from '@/lib/site';

const BOARD = [
  { t: 'Gas smell near the stove', p: 'Maple Court · 101', u: 'Emergency', c: 'bg-red/10 text-red', s: 'Technician on the way' },
  { t: 'Kitchen sink leaking', p: 'Riverside Lofts · 2A', u: 'Urgent', c: 'bg-teal/10 text-teal', s: 'Estimate waiting' },
  { t: 'AC not cooling', p: 'Oak Park · Unit 1', u: 'Normal', c: 'bg-amber/10 text-amber', s: 'Assigned' },
  { t: 'Bedroom door lock stuck', p: 'Maple Court · 204', u: 'Normal', c: 'bg-amber/10 text-amber', s: 'Done, awaiting rating' },
];

const STEPS = [
  { icon: MessageSquareText, title: 'Tenant reports', text: 'A message in plain words, with an optional photo.' },
  { icon: Sparkles, title: 'FixNest triages', text: 'Category and urgency are set, with the reasons shown, and the response clock starts.' },
  { icon: UserCheck, title: 'Technician assigned', text: 'Suggested by skill, rating, speed and workload. Auto-assign is optional.' },
  { icon: HandCoins, title: 'Estimate approved', text: 'Within the property limit it flows. Above it, the manager decides.' },
  { icon: ClipboardCheck, title: 'Done and rated', text: 'The tenant confirms, rates the work, and the timeline is kept.' },
];


export default function Home() {
  const posts = sortedPosts().slice(0, 3);
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const appLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'FixNest',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'iOS, Android',
    description: SITE.description,
    url: SITE.url,
  };

  return (
    <div className="min-h-screen bg-ink text-text">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden px-5 pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
          <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-ink-3 px-3.5 py-1.5 text-xs font-semibold text-soft"><span className="h-2 w-2 rounded-full bg-amber" aria-hidden /> Maintenance management for rental properties</span>
              </Reveal>
              <Reveal delay={60}>
                <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.06] sm:text-6xl" aria-label="Every repair request, from first message to final rating.">
                  {'Every repair request, from first message to'.split(' ').map((w, i) => <span key={i} className="word mr-[0.25em]" style={{ animationDelay: `${i * 70}ms` }} aria-hidden>{w}</span>)}
                  {['final', 'rating.'].map((w, i) => <span key={w} className="word hl mr-[0.25em]" style={{ animationDelay: `${(8 + i) * 70}ms` }} aria-hidden>{w}</span>)}
                </h1>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">FixNest turns tenant messages into triaged, assigned and approved repair jobs, so managers stop chasing texts and calls and everyone sees the same status.</p>
              </Reveal>
              <Reveal delay={180}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="#download" className="btn-amber inline-flex h-12 items-center gap-2 rounded-xl px-6 text-base">Get early access <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                  <Link href="#how" className="btn-ghost inline-flex h-12 items-center rounded-xl px-6 text-base font-semibold">See how it works</Link>
                </div>
              </Reveal>
              <Reveal delay={240}>
                <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted">
                  {['For managers, tenants and technicians', 'iOS and Android', 'Invite-only teams'].map((t) => <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-amber" strokeWidth={3} aria-hidden />{t}</li>)}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={150} className="relative">
              <div className="glass-strong overflow-hidden sm:mr-[23%]">
                <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                  <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-red/70" /><span className="h-2.5 w-2.5 rounded-full bg-teal/70" /><span className="h-2.5 w-2.5 rounded-full bg-amber/70" /></div>
                  <p className="text-xs font-semibold text-muted">Open requests · sample data</p>
                </div>
                <div className="grid grid-cols-3 divide-x divide-line border-b border-line text-center">
                  {[['4', 'Open'], ['1', 'Emergency'], ['1', 'Needs approval']].map(([n, l]) => <div key={l} className="px-3 py-4"><p className="font-display text-2xl font-extrabold">{n}</p><p className="text-xs font-medium text-muted">{l}</p></div>)}
                </div>
                <ul className="divide-y divide-line">
                  {BOARD.map((b) => (
                    <li key={b.t} className="flex items-center gap-3 px-5 py-3.5">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold">{b.t}</p>
                        <p className="truncate text-xs text-muted">{b.p} · {b.s}</p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${b.c}`}>{b.u}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="absolute -bottom-12 right-0 hidden w-[19%] sm:block"><Phone src="/screens/tenant-home.webp" alt="FixNest tenant app" priority className="floaty" /></div>
              <div className="floaty-slow absolute -left-6 -top-5 z-10 hidden items-center gap-3 rounded-2xl border border-line bg-ink-3 p-3 pr-5 shadow-xl lg:flex"><span className="grid h-9 w-9 place-items-center rounded-xl bg-red/10 text-red"><AlertTriangle className="h-4 w-4" aria-hidden /></span><div><p className="text-xs font-bold">Emergency detected</p><p className="text-[11px] text-muted">Respond within 1 hour</p></div></div>
              <div className="floaty absolute -bottom-16 left-6 z-10 hidden items-center gap-3 rounded-2xl border border-line bg-ink-3 p-3 pr-5 shadow-xl lg:flex"><span className="grid h-9 w-9 place-items-center rounded-xl bg-amber/10 text-amber"><UserCheck className="h-4 w-4" aria-hidden /></span><div><p className="text-xs font-bold">Technician assigned</p><p className="text-[11px] text-muted">SafeFlame Gas &amp; Heating</p></div></div>
            </Reveal>
          </div>
        </section>

        <section className="pb-10 pt-14" aria-label="Categories"><p className="mb-5 text-center text-xs font-bold uppercase tracking-widest text-faint">Understands 10 kinds of repair</p><CategoryMarquee /></section>

        {/* FACT STRIP */}
        <section className="border-y border-line bg-ink-2 px-5 py-10" aria-label="FixNest at a glance">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 text-center lg:grid-cols-4">
            {[
              [<CountUp key="a" to={FACTS.categories.length} />, 'repair categories'],
              [<CountUp key="b" to={FACTS.urgency.length} />, 'urgency levels'],
              [<span key="c"><CountUp to={1} />h</span>, 'emergency response target'],
              [<CountUp key="d" to={FACTS.roles.length} />, 'roles, one shared timeline'],
            ].map(([n, l], i) => (
              <div key={i}><dt className="sr-only">{l as string}</dt><dd><p className="font-display text-4xl font-extrabold text-amber">{n}</p><p className="mt-1 text-sm font-medium text-muted">{l}</p></dd></div>
            ))}
          </dl>
        </section>

        {/* PROBLEM */}
        <section className="px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">The problem</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">Repairs shouldn’t live in text threads</h2>
              <p className="mt-4 text-lg text-soft">When requests arrive by text, call and email, urgency gets guessed and status gets lost.</p>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
              <Reveal className="card p-7">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-red"><X className="h-4 w-4" aria-hidden /> Without FixNest</p>
                <ul className="mt-5 space-y-3.5 text-soft">
                  {['Requests scattered across texts, calls and email', 'Nobody is sure which problem is an emergency', 'Tenants keep asking “any update?”', 'Quotes approved over chat, with no record', 'Same leak reported three times, no history'].map((t) => <li key={t} className="flex gap-3"><X className="mt-1 h-4 w-4 shrink-0 text-red/70" aria-hidden />{t}</li>)}
                </ul>
              </Reveal>
              <Reveal delay={80} className="card border-amber/30 p-7">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-amber"><Check className="h-4 w-4" strokeWidth={3} aria-hidden /> With FixNest</p>
                <ul className="mt-5 space-y-3.5 text-soft">
                  {['One request, one timeline, one place', 'Urgency set with reasons, emergencies first', 'Live status for tenants, no chasing', 'Approval limits and recorded estimates', 'Full history per unit and per property'].map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-amber" strokeWidth={3} aria-hidden />{t}</li>)}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* HOW */}
        <section id="how" className="scroll-mt-20 bg-ink-2 px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">How it works</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">Five steps, no chasing</h2>
            </Reveal>
            <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-5">
              <span className="absolute left-[10%] right-[10%] top-6 hidden h-px bg-line-2 md:block" aria-hidden />
              {STEPS.map((s, i) => (
                <Reveal key={s.title} as="li" delay={i * 70} className="relative flex gap-4 md:block md:text-center">
                  <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line-2 bg-ink-3 text-amber md:mx-auto"><s.icon className="h-5 w-5" aria-hidden /></span>
                  <div className="md:mt-5"><p className="text-xs font-bold text-faint">STEP {i + 1}</p><h3 className="mt-1 text-lg font-bold">{s.title}</h3><p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p></div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* LIFECYCLE */}
        <section className="px-5 py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <p className="eyebrow">One shared timeline</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">Watch a repair from report to rating</h2>
              <p className="mt-4 text-lg leading-relaxed text-soft">Every request keeps a record of who did what and when. Tenants stop asking for updates, managers stop reconstructing what happened, technicians stop guessing.</p>
              <ul className="mt-7 space-y-3.5">
                {['Status changes notify the right person', 'Estimates and approvals are recorded, not lost in chat', 'Photos and messages stay attached to the job'].map((t) => <li key={t} className="flex items-start gap-3 text-soft"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber/15 text-amber"><Check className="h-3 w-3" strokeWidth={3} aria-hidden /></span>{t}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={100}><Timeline /></Reveal>
          </div>
        </section>

        {/* TRIAGE DEMO */}
        <section id="demo" className="scroll-mt-20 bg-ink-2 px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-5xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Try it</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">Type a problem. Watch it get triaged.</h2>
              <p className="mt-4 text-lg text-soft">Triage uses clear keyword rules, not guesswork, and always shows its reasons.</p>
            </Reveal>
            <Reveal className="mt-10"><TriageDemo /></Reveal>
          </div>
        </section>

        {/* PRODUCT */}
        <section id="product" className="scroll-mt-20 px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">The product</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">One app, three views</h2>
              <p className="mt-4 text-lg text-soft">Each person sees what they need, and nothing they don’t.</p>
            </Reveal>
            <Reveal className="mt-10"><RoleTabs /></Reveal>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="scroll-mt-20 bg-ink-2 px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Features</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">Everything a repair needs, in one place</h2>
            </Reveal>
            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
              <Reveal className="card overflow-hidden p-7 md:col-span-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber/10 text-amber"><Sparkles className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-2xl font-bold">Smart triage, with reasons</h3>
                <p className="mt-2 max-w-md text-muted">Urgency and category from plain language. Gas smell and flooding are always emergencies. You can read why, and change it.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[['“smell gas near the stove”', 'Emergency', 'bg-red/10 text-red'], ['“AC not cooling”', 'Urgent', 'bg-teal/10 text-teal'], ['“door lock is stiff”', 'Normal', 'bg-amber/10 text-amber'], ['“paint scratch in hallway”', 'Low', 'bg-ink-4 text-soft']].map(([m, u, c]) => (
                    <div key={m} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-ink-2 px-4 py-3 text-sm"><span className="truncate text-soft">{m}</span><span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${c}`}>{u}</span></div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={80} className="card p-7 md:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber/10 text-amber"><UserCheck className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Technician matching</h3>
                <p className="mt-2 text-sm text-muted">Ranked by skill, rating, response speed and workload.</p>
                <ul className="mt-5 space-y-2.5">
                  {[['SafeFlame Gas', 98], ['Reliable Rooter', 84], ['CoolAir HVAC', 61]].map(([n, v]) => <li key={n as string}><div className="flex justify-between text-xs font-semibold"><span>{n}</span><span className="text-muted">{v}</span></div><div className="mt-1 h-1.5 rounded-full bg-ink-4"><div className="h-full rounded-full bg-amber" style={{ width: `${v}%` }} /></div></li>)}
                </ul>
                <p className="mt-3 text-[11px] text-faint">Sample scores</p>
              </Reveal>
              <Reveal className="card p-7 md:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber/10 text-amber"><HandCoins className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Approval limits</h3>
                <p className="mt-2 text-sm text-muted">Small repairs flow. Big ones wait for you.</p>
                <div className="mt-5 rounded-xl border border-line bg-ink-2 p-4"><div className="flex items-baseline justify-between"><span className="text-xs font-semibold text-muted">Limit · Maple Court</span><span className="font-display text-xl font-extrabold">$250</span></div><div className="mt-3 h-2 rounded-full bg-ink-4"><div className="h-full w-[72%] rounded-full bg-amber" /></div><p className="mt-2 text-xs text-muted">$180 estimate: auto-approved</p></div>
              </Reveal>
              <Reveal delay={80} className="card p-7 md:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber/10 text-amber"><Camera className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Photos and messages</h3>
                <p className="mt-2 text-sm text-muted">Details stay with the job, not buried in a chat.</p>
                <div className="mt-5 space-y-2 text-sm"><div className="w-[85%] rounded-2xl rounded-bl-sm bg-ink-4 px-3.5 py-2.5 text-soft">Is the water off?</div><div className="ml-auto w-[80%] rounded-2xl rounded-br-sm bg-amber px-3.5 py-2.5 text-white">Yes, main valve closed.</div></div>
              </Reveal>
              <Reveal delay={160} className="card p-7 md:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber/10 text-amber"><Bell className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Notifications</h3>
                <p className="mt-2 text-sm text-muted">The right person hears about each change.</p>
                <ul className="mt-5 space-y-2 text-xs">{['Estimate waiting for approval', 'Technician accepted your job', 'Your repair is complete'].map((t) => <li key={t} className="flex items-center gap-2.5 rounded-lg border border-line bg-ink-2 px-3 py-2.5"><span className="h-2 w-2 rounded-full bg-amber" />{t}</li>)}</ul>
              </Reveal>
              <Reveal className="card p-7 md:col-span-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber/10 text-amber"><Lock className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Invite-only teams</h3>
                <p className="mt-2 text-sm text-muted">Tenants and technicians join with a code from the manager. No public sign-ups, no strangers in your properties.</p>
                <div className="mt-5 flex gap-2">{['K','7','M','4','Q','9'].map((c, i) => <span key={i} className="grid h-11 w-9 place-items-center rounded-lg border border-line-2 bg-ink-2 font-display text-lg font-extrabold text-amber">{c}</span>)}</div>
                <p className="mt-2 text-[11px] text-faint">Example code</p>
              </Reveal>
              <Reveal delay={80} className="card p-7 md:col-span-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber/10 text-amber"><Building2 className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Many properties, one view</h3>
                <p className="mt-2 text-sm text-muted">Units, tenants and technicians for every building, with history per unit so repeat problems stand out.</p>
                <ul className="mt-5 grid grid-cols-3 gap-3 text-center">{[['Maple Court', '12 units'], ['Riverside Lofts', '8 units'], ['Oak Park', '6 units']].map(([n, u]) => <li key={n} className="rounded-xl border border-line bg-ink-2 px-2 py-3"><p className="text-xs font-bold">{n}</p><p className="text-[11px] text-muted">{u}</p></li>)}</ul>
                <p className="mt-2 text-[11px] text-faint">Sample properties</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ANALYTICS */}
        <section className="px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Analytics</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">See where repairs, time and money go</h2>
              <p className="mt-4 text-lg text-soft">Spot the building that keeps leaking and the technician who answers fastest.</p>
            </Reveal>
            <Reveal className="mt-10"><AnalyticsChart /></Reveal>
          </div>
        </section>

        {/* CONTROL */}
        <section id="control" className="band-dark scroll-mt-20 px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Control</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">Fast for small jobs. Firm for big ones.</h2>
              <p className="mt-4 text-lg text-soft">Set a spending limit per property and a response target per urgency level.</p>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Reveal className="rounded-2xl border border-line-2 bg-white/[0.04] p-6 sm:p-8">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-amber"><HandCoins className="h-4 w-4" aria-hidden /> Approval flow</p>
                <div className="mt-6 space-y-3 text-sm">
                  <div className="rounded-xl border border-line-2 p-4"><p className="font-bold">Technician sends an estimate</p></div>
                  <div className="ml-4 border-l-2 border-line-2 pl-5">
                    <div className="rounded-xl bg-amber/10 p-4"><p className="font-bold text-amber">At or under the property limit</p><p className="mt-1 text-soft">Approved automatically. Work can start.</p></div>
                    <div className="mt-3 rounded-xl bg-teal/10 p-4"><p className="font-bold text-teal">Over the limit</p><p className="mt-1 text-soft">Waits for the manager to approve or decline.</p></div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={80} className="rounded-2xl border border-line-2 bg-white/[0.04] p-6 sm:p-8">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-amber"><Zap className="h-4 w-4" aria-hidden /> Response targets</p>
                <ul className="mt-6 divide-y divide-line">
                  {FACTS.urgency.map((u) => (
                    <li key={u.level} className="flex items-center justify-between gap-4 py-3.5">
                      <div><p className="font-bold">{u.level}</p><p className="text-sm text-muted">{u.note}</p></div>
                      <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-sm font-bold">{u.target}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* COMPARE */}
        <section className="bg-ink-2 px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-5xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Compare</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">Why not just use texts and a spreadsheet?</h2>
            </Reveal>
            <Reveal className="mt-10 overflow-x-auto rounded-2xl border border-line bg-ink-3 scroll-thin">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead><tr className="border-b border-line"><th scope="col" className="px-5 py-4 font-semibold text-muted">&nbsp;</th><th scope="col" className="px-5 py-4 font-semibold text-muted">Texts &amp; calls</th><th scope="col" className="px-5 py-4 font-semibold text-muted">Spreadsheet</th><th scope="col" className="bg-amber/10 px-5 py-4 font-bold text-amber">FixNest</th></tr></thead>
                <tbody>
                  {[
                    ['Urgency is set with reasons', false, false, true],
                    ['Live status for tenants', false, false, true],
                    ['Technician suggested automatically', false, false, true],
                    ['Spending limits and approvals', false, 'Manual', true],
                    ['Photos and messages on the job', 'Scattered', false, true],
                    ['History per unit and property', false, 'Manual', true],
                  ].map(([l, a, b, c]) => (
                    <tr key={l as string} className="border-b border-line last:border-0">
                      <th scope="row" className="px-5 py-4 font-semibold">{l as string}</th>
                      {[a, b].map((v, i) => <td key={i} className="px-5 py-4 text-muted">{v === false ? <X className="h-4 w-4 text-red/70" aria-label="No" /> : <span className="inline-flex items-center gap-1.5"><Minus className="h-4 w-4" aria-hidden />{v as string}</span>}</td>)}
                      <td className="bg-amber/5 px-5 py-4"><Check className="h-5 w-5 text-amber" strokeWidth={3} aria-label="Yes" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>

        {/* USE CASES */}
        <section className="px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Who it is for</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">Built for the people who keep homes running</h2>
            </Reveal>
            <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                { i: HomeIcon, t: 'Independent landlords', d: 'A few properties and no time. Get requests in one place and keep repairs from becoming midnight phone calls.' },
                { i: Building2, t: 'Property managers', d: 'Many buildings, many technicians. Triage, assign, approve and review analytics without a spreadsheet.' },
                { i: Users, t: 'Maintenance teams', d: 'Clear jobs with address, problem and photos. Accept, estimate, finish, and get rated for the work.' },
              ].map((c, i) => (
                <Reveal key={c.t} as="li" delay={i * 80} className="card p-7 transition hover:-translate-y-1">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber text-white"><c.i className="h-6 w-6" aria-hidden /></span>
                  <h3 className="mt-6 text-xl font-bold">{c.t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{c.d}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* TRUST */}
        <section className="bg-ink-2 px-5 py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <p className="eyebrow">Trust</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Clear about your data</h2>
              <p className="mt-4 text-lg text-soft">We say what we store and why, and how to remove it.</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold"><Link href="/privacy" className="text-amber hover:underline">Privacy policy</Link><Link href="/terms" className="text-amber hover:underline">Terms</Link><Link href="/support#delete" className="text-amber hover:underline">Delete your account</Link></div>
            </Reveal>
            <ul className="grid gap-4 sm:grid-cols-2">
              {[[Lock, 'Invite-only access', 'People join a team with a code from the manager.'], [FileClock, 'An audit trail', 'Every status change is recorded on the request.'], [HandCoins, 'Spending guardrails', 'Per-property limits stop surprise invoices.'], [ShieldCheck, 'Safety reminder', 'Emergencies show a prompt to call local emergency services first.']].map(([I, t, d], i) => {
                const Icon = I as typeof Lock;
                return <Reveal key={t as string} as="li" delay={i * 60} className="card flex gap-4 p-5"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber/10 text-amber"><Icon className="h-5 w-5" aria-hidden /></span><div><p className="font-bold">{t as string}</p><p className="mt-1 text-sm text-muted">{d as string}</p></div></Reveal>;
              })}
            </ul>
          </div>
        </section>

        {/* BLOG */}
        <section className="px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div><p className="eyebrow">Learn</p><h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">From the blog</h2></div>
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-amber hover:underline">All articles <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </Reveal>
            <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {posts.map((p, i) => (
                <Reveal key={p.slug} as="li" delay={i * 70}>
                  <Link href={`/blog/${p.slug}`} className="card group flex h-full flex-col p-6 transition hover:-translate-y-1">
                    <span className="w-fit rounded-full bg-amber/10 px-3 py-1 text-xs font-bold text-amber">{p.category}</span>
                    <h3 className="mt-4 flex-1 text-lg font-bold leading-snug group-hover:text-amber">{p.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                    <p className="mt-5 flex justify-between text-xs text-faint"><span>{fmtPostDate(p.date)}</span><span>{p.minutes} min read</span></p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 bg-ink-2 px-5 py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.4fr]">
            <Reveal>
              <p className="eyebrow">FAQ</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Questions, answered</h2>
              <p className="mt-4 text-soft">Something missing? Write to <a href={`mailto:${SITE.email}`} className="font-semibold text-amber hover:underline">{SITE.email}</a> or visit <Link href="/support" className="font-semibold text-amber hover:underline">Support</Link>.</p>
            </Reveal>
            <Reveal delay={80}><Faq items={FAQ} /></Reveal>
          </div>
        </section>

        {/* CTA */}
        <section id="download" className="band-dark scroll-mt-20 px-5 py-20 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <h2 className="text-3xl font-extrabold sm:text-5xl">Bring order to your repairs</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-soft">FixNest is coming to iOS and Android. Store links will appear here at launch, or write to us for early access.</p>
              <StoreButtons className="mt-9 justify-center" />
              <a href={`mailto:${SITE.email}?subject=FixNest%20early%20access`} className="btn-amber mt-8 inline-flex h-12 items-center gap-2 rounded-xl px-6">Request early access <ArrowRight className="h-4 w-4" aria-hidden /></a>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
