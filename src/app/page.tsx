import {
  ArrowRight, BadgeCheck, BarChart3, Bell, Building2, Camera, Check, ClipboardCheck, FileClock, HandCoins, Home as HomeIcon, Hammer, Mail, MessageCircleQuestion,
  MessageSquareText, Repeat, ShieldCheck, Sparkles, UserCog, UsersRound, Wrench, Zap,
} from 'lucide-react';
import Link from 'next/link';
import { Faq } from '@/components/Faq';
import { SiteFooter, SiteHeader } from '@/components/Chrome';
import { HowSteps, type Step } from '@/components/HowSteps';
import { CountUp, Parallax, Reveal } from '@/components/Motion';
import { Phone } from '@/components/Phone';
import { Showcase } from '@/components/Showcase';
import { StoreButtons } from '@/components/StoreButtons';
import { TriageDemo } from '@/components/TriageDemo';
import { sortedPosts, fmtPostDate } from '@/lib/blog';
import { FAQ } from '@/lib/faq';
import { FACTS, SITE } from '@/lib/site';

const PHRASES = [
  'Kitchen sink is leaking under the cabinet',
  'AC is not cooling, it is very hot in the bedroom',
  'I can smell gas near the stove',
  'Front door lock is stuck',
  'Water heater not heating since yesterday',
  'Roaches in the kitchen',
  'Living room outlet is sparking',
  'Toilet is blocked and not draining',
];

const STEPS: Step[] = [
  { icon: 'message', title: 'Tenant writes it', text: 'A message in plain words, with an optional photo. No forms about pipes and fuse boxes.' },
  { icon: 'sparkles', title: 'FixNest triages', text: 'It picks the category and urgency, shows why, and starts the response clock. Gas smell and flooding are always emergencies.' },
  { icon: 'user', title: 'The right technician', text: 'The best available technician is suggested by skill, rating, response speed and current workload. Auto-assign is optional.' },
  { icon: 'activity', title: 'Everyone sees status', text: 'Accepted, estimate, approval, in progress, done, rated. Tenant, manager and technician all see the same timeline.' },
];

const ROLES = [
  { icon: UserCog, who: 'Property managers', say: '“What needs me right now?”', text: 'A dashboard of open requests, emergencies and approvals across every building, with analytics when you want them.' },
  { icon: Building2, who: 'Landlords & owners', say: '“Where is the money going?”', text: 'Spend per property, repeat problems and approval limits, so small repairs flow and big ones wait for you.' },
  { icon: HomeIcon, who: 'Tenants', say: '“Just tell me it is handled.”', text: 'Report in seconds, follow progress, message the team and confirm when it is fixed.' },
  { icon: Hammer, who: 'Technicians', say: '“Give me the job, not a chat.”', text: 'Clear jobs with the address, the problem and photos. Accept, send an estimate, finish, get rated.' },
];

const CONTROL = [
  { icon: HandCoins, title: 'Approval limits', text: 'Set a spending limit for each property. Estimates above it wait for your approval before work starts.' },
  { icon: FileClock, title: 'A timeline on every request', text: 'Who did what and when: created, triaged, assigned, accepted, started, done. Nothing relies on memory.' },
  { icon: Zap, title: 'Emergencies first', text: 'Safety-critical words jump the queue, get the shortest response target and show a safety reminder.' },
  { icon: ShieldCheck, title: 'Your data, handled openly', text: 'Read exactly what is stored and why in the Privacy policy, and how to delete it in Support.' },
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
        {/* ───────────── HERO ───────────── */}
        <section className="grain relative overflow-hidden px-5 pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40">
          <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] glow-amber opacity-70" aria-hidden />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[620px] w-[620px] glow-amber opacity-40" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-white/[0.04] py-1.5 pl-2 pr-4 text-xs font-semibold text-soft">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-amber text-[#04150d]"><Wrench className="h-3.5 w-3.5" aria-hidden /></span>
                  Maintenance for landlords &amp; property managers
                </span>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-7 text-[2.9rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.6rem]">
                  {['Repairs', 'sorted,'].map((w, i) => <span key={w} className="word mr-[0.22em] inline-block" style={{ animationDelay: `${150 + i * 110}ms` }}>{w}</span>)}
                  <span className="serif-i shimmer mt-1 block text-[1.12em] font-normal leading-[1.02] tracking-normal">
                    {['not', 'lost', 'in', 'chat.'].map((w, i) => <span key={w} className="word mr-[0.22em] inline-block" style={{ animationDelay: `${420 + i * 110}ms` }}>{w}</span>)}
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-soft sm:text-xl">
                  Tenants write the problem in plain words. FixNest checks how urgent it is, the right technician gets the job, and <span className="text-text">everyone sees live status</span> until it is fixed.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <StoreButtons />
                  <Link href="/#how" className="group inline-flex items-center gap-2 px-2 text-sm font-bold text-soft transition hover:text-amber">See how it works <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></Link>
                </div>
              </Reveal>
              <Reveal delay={320}>
                <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
                  <div><dt className="sr-only">Problem categories</dt><dd><p className="font-display text-3xl font-extrabold text-text"><CountUp to={FACTS.categories.length} /></p><p className="text-xs text-muted">problem categories</p></dd></div>
                  <div><dt className="sr-only">Urgency levels</dt><dd><p className="font-display text-3xl font-extrabold text-text"><CountUp to={FACTS.urgency.length} /></p><p className="text-xs text-muted">urgency levels</p></dd></div>
                  <div><dt className="sr-only">Roles</dt><dd><p className="font-display text-3xl font-extrabold text-text"><CountUp to={FACTS.roles.length} /></p><p className="text-xs text-muted">roles, one app</p></dd></div>
                </dl>
              </Reveal>
            </div>

            {/* phones */}
            <Reveal from="zoom" delay={200} className="relative mx-auto aspect-[1/1.12] w-full max-w-[540px]">
              <div className="floaty-slow absolute left-[-3%] top-[24%] z-0 w-[36%] -rotate-[8deg] opacity-90"><Parallax speed={0.06}><Phone src="/screens/triage.webp" alt="FixNest request detail with triage" /></Parallax></div>
              <div className="floaty absolute right-[-3%] top-[30%] z-0 w-[36%] rotate-[8deg] opacity-90"><Parallax speed={-0.05}><Phone src="/screens/vendor-jobs.webp" alt="FixNest technician jobs" /></Parallax></div>
              <div className="absolute left-[25%] top-[2%] z-10 w-[50%]"><Phone src="/screens/dashboard.webp" alt="FixNest manager dashboard" priority /></div>

              <div className="glass-strong pop-in absolute left-0 top-[6%] z-20 max-w-[58%] px-4 py-3 text-sm shadow-2xl shadow-black/40 sm:left-[-4%]" style={{ animationDelay: '700ms' }}>
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-amber"><MessageSquareText className="h-3 w-3" aria-hidden /> Tenant, Unit 201</p>
                <p className="mt-1 font-semibold leading-snug">“I can smell gas near the stove”</p>
              </div>
              <div className="glass-strong pop-in absolute bottom-[8%] right-0 z-20 flex items-center gap-3 px-4 py-3 shadow-2xl shadow-black/40 sm:right-[-4%]" style={{ animationDelay: '1200ms' }}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-red/20 text-red"><Zap className="h-5 w-5" aria-hidden /></span>
                <div><p className="text-sm font-bold">Emergency · Gas</p><p className="text-xs text-muted">Respond in 1 hour</p></div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────────── PHRASE MARQUEE ───────────── */}
        <section aria-label="Things tenants write" className="hairline-top border-b border-line bg-ink-2 py-5">
          <div className="mask-x overflow-hidden">
            <ul className="marquee gap-4">
              {[...PHRASES, ...PHRASES].map((p, i) => (
                <li key={i} aria-hidden={i >= PHRASES.length} className="mr-4 flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full border border-line px-5 py-2.5 text-sm text-soft">
                  <Wrench className="h-3.5 w-3.5 text-amber" aria-hidden /> “{p}”
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── HOW IT WORKS ───────────── */}
        <section id="how" className="relative scroll-mt-20 px-5 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal from="blur" className="max-w-2xl">
              <p className="eyebrow">How it works</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">From a message to a <span className="serif-i grad-text text-[1.1em] font-normal">fixed problem.</span></h2>
              <p className="mt-5 text-lg leading-relaxed text-soft">No phone tag, no lost WhatsApp threads. Every request follows the same path, and everyone can see where it is.</p>
            </Reveal>
            <HowSteps steps={STEPS} />
          </div>
        </section>

        {/* ───────────── LIVE DEMO ───────────── */}
        <section id="demo" className="relative scroll-mt-20 overflow-hidden bg-ink-2 px-5 py-24 sm:py-28">
          <div className="mx-auto max-w-5xl">
            <Reveal from="blur" className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Try it</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Type a problem. Watch it get <span className="serif-i grad-text text-[1.1em] font-normal">triaged.</span></h2>
              <p className="mt-5 text-lg text-soft">Pick an example, or write your own. This is how FixNest reads what a tenant sends.</p>
            </Reveal>
            <Reveal className="mt-12" delay={100}><TriageDemo /></Reveal>
          </div>
        </section>

        {/* ───────────── SHOWCASE ───────────── */}
        <section id="screens" className="relative scroll-mt-20 overflow-hidden px-5 py-24 sm:py-32">
          <div className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 glow-amber opacity-30" aria-hidden />
          <div className="relative mx-auto max-w-6xl">
            <Reveal from="blur" className="mb-14 max-w-2xl">
              <p className="eyebrow">Inside the app</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">One app, <span className="serif-i grad-text text-[1.1em] font-normal">three points of view.</span></h2>
            </Reveal>
            <Showcase />
          </div>
        </section>

        {/* ───────────── FEATURES BENTO ───────────── */}
        <section id="features" className="relative scroll-mt-20 border-t border-line bg-ink-2 px-5 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal from="blur" className="max-w-2xl">
              <p className="eyebrow">Features</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Small things, <span className="serif-i grad-text text-[1.1em] font-normal">done properly.</span></h2>
            </Reveal>

            <div className="mt-14 grid auto-rows-auto gap-5 lg:grid-cols-6">
              <Reveal from="zoom" className="glass relative overflow-hidden p-7 lg:col-span-4">
                <p className="eyebrow">Plain words in, organized ticket out</p>
                <h3 className="mt-3 max-w-md text-2xl font-bold leading-snug sm:text-3xl">Every message becomes a clear request.</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">Category, urgency, response target and a short summary are filled in for you, so you never have to decode a vague text at 11 pm.</p>
                <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                  {[['Sink leaking', 'Plumbing', 'Urgent', 'text-teal'], ['No power in kitchen', 'Electrical', 'Urgent', 'text-teal'], ['Gas smell', 'Gas', 'Emergency', 'text-red']].map(([a, b, c, d]) => (
                    <div key={a} className="rounded-2xl border border-line bg-ink/60 p-4"><p className="font-semibold">{a}</p><p className="text-xs text-muted">{b}</p><p className={`mt-3 font-display text-lg font-bold ${d}`}>{c}</p></div>
                  ))}
                </div>
              </Reveal>

              <Reveal from="zoom" delay={80} className="glass relative overflow-hidden p-7 lg:col-span-2">
                <p className="eyebrow">Message your team</p>
                <h3 className="mt-3 text-2xl font-bold leading-snug">Updates stay with the request.</h3>
                <div className="mt-5 space-y-3 text-sm">
                  <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-amber px-4 py-2.5 font-semibold text-[#04150d]">Is someone coming today?</p>
                  <p className="w-fit max-w-[92%] rounded-2xl rounded-bl-md bg-ink-4 px-4 py-2.5 text-soft">Yes, between 2 and 4 pm. I will call before I arrive.</p>
                </div>
              </Reveal>

              <Reveal from="zoom" className="glass flex flex-col p-7 lg:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal/15 text-teal"><HandCoins className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Approve costs above your limit</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">Small repairs go ahead. Larger estimates wait for one tap from you.</p>
                <div className="mt-auto rounded-2xl border border-line bg-ink/60 px-4 py-3 text-sm"><div className="flex items-center justify-between"><span className="text-soft">Water heater · $240</span><span className="font-bold text-teal">Needs approval</span></div><p className="mt-1 text-xs text-muted">Limit for this property: $200</p></div>
              </Reveal>

              <Reveal from="zoom" delay={80} className="glass flex flex-col p-7 lg:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber/15 text-amber"><BarChart3 className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Analytics that mean something</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">Requests per week, response SLA, resolution time, spend and vendor performance.</p>
                <div className="mt-auto flex h-20 items-end gap-1.5 pt-5" aria-hidden>
                  {[38, 62, 44, 80, 55, 92, 70, 48, 66].map((h, i) => <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-amber/30 to-amber" style={{ height: `${h}%` }} />)}
                </div>
              </Reveal>

              <Reveal from="zoom" delay={160} className="glass flex flex-col p-7 lg:col-span-2">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-text"><Repeat className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-bold">Spot repeat problems</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">The same unit with the same issue three times in 90 days is flagged, so you can replace instead of repair.</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5 text-xs font-semibold">
                  {['Unit 2B · Plumbing 3×', 'Unit 101 · AC 2×'].map((c, i) => <span key={c} className={`rounded-full border px-3 py-1.5 ${i === 0 ? 'border-transparent bg-cream text-cream-ink' : 'border-line-2 text-soft'}`}>{c}</span>)}
                </div>
              </Reveal>

              <Reveal from="zoom" className="glass p-7 lg:col-span-3">
                <div className="flex items-start gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber"><Bell className="h-5 w-5" aria-hidden /></span>
                  <div>
                    <h3 className="text-xl font-bold">Everyone is told at every step</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">New request, assignment, accepted, estimate approved, work done. Each person gets notified only about what concerns them.</p>
                  </div>
                </div>
              </Reveal>

              <Reveal from="zoom" delay={80} className="glass p-7 lg:col-span-3">
                <div className="flex items-start gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber"><Camera className="h-5 w-5" aria-hidden /></span>
                  <div>
                    <h3 className="text-xl font-bold">Photos, ratings and history</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">Tenants attach photos, technicians finish with a note and final cost, and tenants confirm the fix with a rating you can learn from.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────────── URGENCY ───────────── */}
        <section id="urgency" className="relative scroll-mt-20 overflow-hidden px-5 py-24 sm:py-32">
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow">Response targets</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Urgent things <span className="serif-i grad-text text-[1.1em] font-normal">go first.</span></h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-soft">Each request gets one of four urgency levels and a first-response target. A countdown on the request shows whether you are on time.</p>
              <div className="mt-8">
                <p className="flex items-center gap-2 text-sm font-bold text-text"><ClipboardCheck className="h-4 w-4 text-amber" aria-hidden /> Ten problem categories</p>
                <ul className="mt-3 flex flex-wrap gap-2">{FACTS.categories.map((l) => <li key={l} className="rounded-full border border-line-2 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-soft">{l}</li>)}</ul>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <ul className="space-y-3">
                {FACTS.urgency.map((u, i) => (
                  <li key={u.level} className="glass flex items-center gap-4 p-5">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-sm font-extrabold ${i === 0 ? 'bg-red/15 text-red' : i === 1 ? 'bg-teal/15 text-teal' : i === 2 ? 'bg-amber/15 text-amber' : 'bg-white/10 text-soft'}`}>{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{u.level}</p>
                      <p className="text-sm text-muted">{u.note}</p>
                    </div>
                    <p className="shrink-0 text-right text-sm font-bold text-soft">Respond in<br /><span className="font-display text-lg text-text">{u.target}</span></p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ───────────── BUILT FOR (paper) ───────────── */}
        <section id="roles" className="paper relative scroll-mt-20 overflow-hidden px-5 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal from="blur" className="max-w-2xl">
              <p className="eyebrow !text-[#0b8a5c]">Who it is for</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Everyone in the repair chain, <span className="serif-i text-[1.1em] font-normal text-[#0e9f6e]">on one page.</span></h2>
              <p className="muted mt-5 text-lg leading-relaxed">Whether you manage three apartments or three hundred, the same simple flow keeps tenants, you and your technicians in sync.</p>
            </Reveal>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ROLES.map((u, i) => {
                const Icon = u.icon;
                return (
                  <Reveal as="li" from="zoom" key={u.who} delay={i * 80} className="rounded-3xl border border-cream-line bg-white/70 p-6 shadow-[0_20px_50px_-30px_rgba(10,60,40,0.4)] transition hover:-translate-y-1.5">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream-ink text-amber"><Icon className="h-6 w-6" aria-hidden /></span>
                    <h3 className="mt-6 text-xl font-bold">{u.who}</h3>
                    <p className="serif-i mt-3 text-xl leading-snug text-[#0b7a54]">{u.say}</p>
                    <p className="muted mt-3 text-sm leading-relaxed">{u.text}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ───────────── CONTROL ───────────── */}
        <section id="trust" className="relative scroll-mt-20 px-5 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_1fr]">
              <Reveal from="blur">
                <p className="eyebrow">Stay in control</p>
                <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Fast for tenants. <span className="serif-i grad-text text-[1.1em] font-normal">Accountable for you.</span></h2>
              </Reveal>
              <Reveal delay={100}><p className="text-lg leading-relaxed text-soft">Speed is only useful if you can still see and steer. FixNest keeps limits, history and safety rules in the open.</p></Reveal>
            </div>
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CONTROL.map((t, i) => {
                const Icon = t.icon;
                return (
                  <Reveal as="li" from="zoom" key={t.title} delay={i * 80} className="glass p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal/15 text-teal"><Icon className="h-6 w-6" aria-hidden /></span>
                    <h3 className="mt-6 text-lg font-bold">{t.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
                  </Reveal>
                );
              })}
            </ul>
            <Reveal delay={120} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-teal" aria-hidden /> Read how your data is handled:</span>
              <Link href="/privacy" className="font-bold text-amber hover:underline">Privacy policy</Link>
              <Link href="/terms" className="font-bold text-amber hover:underline">Terms of service</Link>
              <Link href="/support#delete" className="font-bold text-amber hover:underline">Delete your account</Link>
            </Reveal>
          </div>
        </section>

        {/* ───────────── BLOG ───────────── */}
        <section id="blog" className="relative scroll-mt-20 border-t border-line bg-ink-2 px-5 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="eyebrow">From the blog</p>
                <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Maintenance, <span className="serif-i grad-text text-[1.1em] font-normal">in plain words.</span></h2>
              </div>
              <Link href="/blog" className="btn-ghost inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-bold">All articles <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </Reveal>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {posts.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={i * 80}>
                  <Link href={`/blog/${p.slug}`} className="glass group flex h-full flex-col p-6 transition hover:-translate-y-1.5 hover:border-amber/40">
                    <span className="w-fit rounded-full bg-amber/15 px-3 py-1 text-xs font-bold text-amber">{p.category}</span>
                    <h3 className="mt-5 flex-1 text-xl font-bold leading-snug group-hover:text-amber">{p.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                    <p className="mt-5 flex items-center justify-between text-xs text-faint"><span>{fmtPostDate(p.date)}</span><span>{p.minutes} min read</span></p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── FAQ ───────────── */}
        <section id="faq" className="relative scroll-mt-20 px-5 py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.4fr]">
            <Reveal from="blur">
              <p className="eyebrow">FAQ</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">Good <span className="serif-i grad-text text-[1.1em] font-normal">questions.</span></h2>
              <p className="mt-5 text-soft">Cannot find yours? We read every email.</p>
              <a href={`mailto:${SITE.email}`} className="btn-ghost mt-6 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-bold"><MessageCircleQuestion className="h-4 w-4" aria-hidden /> Ask us</a>
            </Reveal>
            <Reveal delay={100}><Faq items={FAQ} /></Reveal>
          </div>
        </section>

        {/* ───────────── DOWNLOAD ───────────── */}
        <section id="download" className="relative scroll-mt-20 px-5 pb-24 sm:pb-32">
          <div className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-line-2 bg-gradient-to-br from-[#0f3b2a] via-ink-3 to-ink-2 px-6 py-16 sm:px-14 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-[460px] w-[460px] glow-amber" aria-hidden />
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <Reveal>
                  <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">Fewer calls. <span className="serif-i grad-text text-[1.1em] font-normal">Faster repairs.</span></h2>
                  <p className="mt-6 max-w-lg text-lg leading-relaxed text-soft">Get FixNest for iPhone and Android. Store links go live here the moment the app launches.</p>
                </Reveal>
                <Reveal delay={100}><StoreButtons className="mt-9" /></Reveal>
                <Reveal delay={160}>
                  <a href={`mailto:${SITE.email}?subject=Tell%20me%20when%20FixNest%20launches`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-soft hover:text-amber"><Mail className="h-4 w-4" aria-hidden /> Email me when it launches <ArrowRight className="h-4 w-4" aria-hidden /></a>
                </Reveal>
              </div>
              <Reveal delay={140} className="relative mx-auto hidden w-[62%] max-w-[260px] lg:block">
                <div className="floaty"><Phone src="/screens/tenant-home.webp" alt="FixNest tenant home with quick report buttons" /></div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
