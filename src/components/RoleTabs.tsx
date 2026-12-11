'use client';
import clsx from 'clsx';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { Phone } from './Phone';

const ROLES = [
  {
    id: 'manager', tab: 'Property manager', title: 'One board for every building',
    text: 'See what is open, what is an emergency and what is waiting for your approval, across all properties.',
    points: ['Dashboard with emergencies and approvals on top', 'Triage with the reasons shown', 'Analytics: spend, response time, repeat problems', 'Approval limits per property'],
    shots: [{ src: '/screens/dashboard.webp', alt: 'FixNest manager dashboard' }, { src: '/screens/requests.webp', alt: 'FixNest request list' }],
  },
  {
    id: 'tenant', tab: 'Tenant', title: 'Report it in seconds',
    text: 'Describe the problem like a text message, add a photo and follow the repair until it is done.',
    points: ['Plain-language report, no forms about pipes', 'Live status and a message thread', 'Confirm and rate when it is fixed', 'Joins with a code from the manager'],
    shots: [{ src: '/screens/tenant-home.webp', alt: 'FixNest tenant home' }, { src: '/screens/report.webp', alt: 'FixNest report a problem screen' }],
  },
  {
    id: 'tech', tab: 'Technician', title: 'The job, not a chat thread',
    text: 'Get the address, the problem and photos. Accept, send an estimate, finish the work and get rated.',
    points: ['Jobs list with urgency and address', 'Estimates that respect the approval limit', 'Earnings overview', 'Joins with a code from the manager'],
    shots: [{ src: '/screens/vendor-jobs.webp', alt: 'FixNest technician jobs' }, { src: '/screens/earnings.webp', alt: 'FixNest technician earnings' }],
  },
] as const;

export function RoleTabs() {
  const [i, setI] = useState(0);
  const r = ROLES[i];
  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:justify-center sm:px-0" role="tablist" aria-label="Choose a role">
        {ROLES.map((x, k) => (
          <button key={x.id} role="tab" id={`tab-${x.id}`} aria-selected={k === i} aria-controls={`panel-${x.id}`} onClick={() => setI(k)}
            className={clsx('shrink-0 border-b-2 px-5 py-3 text-sm font-bold transition sm:text-base', k === i ? 'border-amber text-amber' : 'border-transparent text-muted hover:text-text')}>{x.tab}</button>
        ))}
      </div>
      <div key={r.id} role="tabpanel" id={`panel-${r.id}`} aria-labelledby={`tab-${r.id}`} className="pop-in mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h3 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{r.title}</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-soft">{r.text}</p>
          <ul className="mt-7 space-y-3">
            {r.points.map((p) => <li key={p} className="flex items-start gap-3 text-soft"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber/15 text-amber"><Check className="h-3 w-3" strokeWidth={3} aria-hidden /></span>{p}</li>)}
          </ul>
        </div>
        <div className="flex justify-center gap-5 rounded-3xl bg-ink-2 px-4 pb-0 pt-8 sm:gap-8 sm:px-10">
          <div className="w-[44%] max-w-[230px]"><Phone src={r.shots[0].src} alt={r.shots[0].alt} className="!rounded-b-none" /></div>
          <div className="mt-10 w-[44%] max-w-[230px]"><Phone src={r.shots[1].src} alt={r.shots[1].alt} className="!rounded-b-none" /></div>
        </div>
      </div>
    </div>
  );
}
