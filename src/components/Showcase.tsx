'use client';
import clsx from 'clsx';
import { BarChart3, Building2, Check, ClipboardList, Hammer, LayoutDashboard, MessageSquareText, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Phone } from './Phone';

const TABS = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', title: 'Everything that needs you, first.', img: '/screens/dashboard.webp', alt: 'FixNest manager dashboard with open requests, emergencies and spend',
    text: 'The manager home shows what is open, what is an emergency and what is waiting for approval. Urgent requests rise to the top, so nothing important sits unseen.',
    points: ['Open requests, unassigned jobs and approvals at a glance', 'Emergencies are marked in red with a response clock', 'Spend for the last 30 days'] },
  { id: 'requests', icon: ClipboardList, label: 'Requests', title: 'One list, every building.', img: '/screens/requests.webp', alt: 'FixNest requests list with filters for open, emergency, unassigned and done',
    text: 'Every request from every property in one place, with the urgency, status, assigned technician and how long ago it came in. Filter it, or search by problem, unit or tenant.',
    points: ['Filters: Open, Emergency, Unassigned, Done, All', 'Search by problem, unit, tenant or number', 'Response-time countdown on each request'] },
  { id: 'triage', icon: Sparkles, label: 'Triage', title: 'It reads the problem for you.', img: '/screens/triage.webp', alt: 'FixNest request detail with AI triage showing category, confidence and emergency note',
    text: 'Each request is read when it arrives. FixNest picks the category and urgency, shows why, and suggests the best technician. A gas smell is always treated as an emergency.',
    points: ['Category, urgency and confidence, with the reason', 'Suggested technician by skill, rating, speed and workload', 'Safety note on emergencies'] },
  { id: 'report', icon: MessageSquareText, label: 'Report', title: 'Tenants just write it.', img: '/screens/report.webp', alt: 'FixNest tenant report form with a gas smell message being triaged live',
    text: 'No forms about pipes and fuse boxes. A tenant describes the problem like a text message, adds a photo if they like, and sees how it was understood before sending.',
    points: ['Plain words, or one of ten quick-report buttons', 'Photos from camera or gallery', 'Preferred visit time'] },
  { id: 'jobs', icon: Hammer, label: 'Technician', title: 'Jobs, not group chats.', img: '/screens/vendor-jobs.webp', alt: 'FixNest technician home with active jobs, billed amount and availability switch',
    text: 'Technicians see their jobs, accept or decline, send an estimate, start work and mark it done. An availability switch keeps unwanted jobs away.',
    points: ['Accept or decline new jobs', 'Estimates above the property limit wait for approval', 'Earnings and ratings in one tab'] },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', title: 'See what keeps breaking.', img: '/screens/analytics.webp', alt: 'FixNest analytics with requests per week, resolution time and response SLA',
    text: 'Weekly volume, resolution time and how often the first response is on time. Charts show what breaks most, spend per property and which units repeat the same problem.',
    points: ['Requests per week: reported and resolved', 'Response SLA and average resolution time', 'Repeat problems flagged before they get expensive'] },
  { id: 'properties', icon: Building2, label: 'Properties', title: 'Buildings, units and limits.', img: '/screens/properties.webp', alt: 'FixNest properties list with units, open requests and total spend per building',
    text: 'Every building with its units, open requests and total spend. Each property has its own approval limit, so small repairs flow and larger ones wait for a yes.',
    points: ['Units and tenants per building', 'Approval limit per property', 'Issue history and spend per building'] },
] as const;

export function Showcase() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((x) => (x + 1) % TABS.length), 6500);
    return () => clearTimeout(t);
  }, [i, auto, visible]);

  const tab = TABS[i];
  return (
    <div ref={root} className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
      {/* tab list */}
      <div className="order-2 min-w-0 lg:order-1">
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-2 lg:overflow-visible lg:px-0" role="tablist" aria-label="App screens">
          {TABS.map((t, n) => {
            const Icon = t.icon;
            return (
              <button key={t.id} role="tab" aria-selected={n === i} onClick={() => { setAuto(false); setI(n); }}
                className={clsx('group flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition lg:w-full', n === i ? 'border-amber/60 bg-amber/10' : 'border-line hover:border-line-2 hover:bg-white/[0.03]')}>
                <span className={clsx('grid h-9 w-9 place-items-center rounded-xl transition', n === i ? 'bg-amber text-[#04150d]' : 'bg-ink-4 text-muted group-hover:text-amber')}><Icon className="h-[18px] w-[18px]" aria-hidden /></span>
                <span className={clsx('text-sm font-bold lg:text-base', n === i ? 'text-text' : 'text-soft')}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* phone */}
      <div className="order-1 mx-auto w-[min(72vw,290px)] lg:order-2 lg:w-[300px]">
        <div className="relative">
          <div className="pointer-events-none absolute -inset-10 glow-amber opacity-70" aria-hidden />
          <div className="relative">
            <Phone src={TABS[0].img} alt="" className="invisible" />
            {TABS.map((t, n) => (
              <div key={t.id} className={clsx('absolute inset-0 transition-all duration-500', n === i ? 'scale-100 opacity-100' : 'pointer-events-none scale-[0.97] opacity-0')} aria-hidden={n !== i}>
                <Phone src={t.img} alt={t.alt} priority={n === 0} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* copy */}
      <div className="order-3 min-h-[19rem] min-w-0" aria-live="polite">
        <p className="eyebrow">{tab.label}</p>
        <h3 key={tab.id} className="pop-in mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{tab.title}</h3>
        <p key={tab.id + 'p'} className="pop-in mt-4 leading-relaxed text-soft" style={{ animationDelay: '60ms' }}>{tab.text}</p>
        <ul key={tab.id + 'u'} className="pop-in mt-6 space-y-3" style={{ animationDelay: '120ms' }}>
          {tab.points.map((p) => <li key={p} className="flex gap-3 text-sm text-soft"><Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />{p}</li>)}
        </ul>
        <div className="mt-8 flex items-center gap-2" aria-hidden>
          {TABS.map((t, n) => <span key={t.id} className={clsx('h-1.5 rounded-full transition-all', n === i ? 'w-8 bg-amber' : 'w-1.5 bg-line-2')} />)}
        </div>
      </div>
    </div>
  );
}
