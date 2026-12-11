import { Droplets, Flame, Hammer, KeyRound, Snowflake, Sparkles, Bug, Wrench, Zap, Home } from 'lucide-react';

const CATS = [
  [Droplets, 'Plumbing'], [Zap, 'Electrical'], [Snowflake, 'AC & Heating'], [Wrench, 'Appliance'], [Flame, 'Gas'],
  [KeyRound, 'Doors & Locks'], [Home, 'Walls & Roof'], [Bug, 'Pest'], [Sparkles, 'Cleaning'], [Hammer, 'Other'],
] as const;

export function CategoryMarquee() {
  const items = (k: string) => CATS.map(([I, l]) => (
    <li key={k + l} aria-hidden={k === 'b' ? true : undefined} className="mx-2 inline-flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-ink-3 px-5 py-2.5 text-sm font-semibold text-soft">
      <I className="h-4 w-4 text-amber" aria-hidden />{l}
    </li>
  ));
  return (
    <div className="mask-x overflow-hidden py-1">
      <ul className="marquee" aria-label="Repair categories FixNest understands">{items('a')}{items('b')}</ul>
    </div>
  );
}

/** Sample analytics. Numbers are illustrative and labelled as such where used. */
export function AnalyticsChart() {
  const bars = [
    ['Plumbing', 14], ['Electrical', 9], ['AC & Heat', 11], ['Appliance', 7], ['Doors', 4], ['Pest', 3],
  ] as const;
  const max = 14;
  const pts = [38, 34, 36, 28, 30, 22, 18];
  const line = pts.map((v, i) => `${(i / (pts.length - 1)) * 280 + 10},${100 - v * 1.9}`).join(' ');
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="card p-6">
        <p className="text-sm font-bold">Requests by category</p><p className="text-xs text-muted">Last 30 days · sample data</p>
        <div className="mt-6 flex h-44 items-end gap-3" role="img" aria-label="Bar chart of sample requests by category">
          {bars.map(([l, v], i) => (
            <div key={l} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-xs font-bold text-soft">{v}</span>
              <div className="bar w-full rounded-t-lg bg-amber" style={{ height: `${Math.round((v / max) * 112)}px`, animationDelay: `${i * 80}ms`, opacity: 0.55 + (v / max) * 0.45 }} />
              <span className="text-[10px] font-medium text-muted sm:text-xs">{l}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="card p-6">
        <p className="text-sm font-bold">Average first response</p><p className="text-xs text-muted">Hours, last 7 weeks · sample data</p>
        <svg viewBox="0 0 300 110" className="mt-6 h-44 w-full" role="img" aria-label="Line chart of sample response time falling over seven weeks">
          {[20, 50, 80].map((y) => <line key={y} x1="10" x2="290" y1={y} y2={y} stroke="var(--line)" />)}
          <polyline points={`${line} 290,105 10,105`} fill="var(--amber)" opacity="0.08" />
          <polyline className="draw" points={line} fill="none" stroke="var(--amber)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {pts.map((v, i) => <circle key={i} cx={(i / (pts.length - 1)) * 280 + 10} cy={100 - v * 1.9} r="3.5" fill="#fff" stroke="var(--amber)" strokeWidth="2" />)}
        </svg>
        <p className="mt-1 text-xs text-muted">Illustrative. Your own numbers appear in the Analytics screen.</p>
      </div>
    </div>
  );
}
