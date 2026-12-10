// A small, readable version of the rule-based triage used in the FixNest app, so the website demo is honest.

export type Urgency = 'emergency' | 'urgent' | 'normal' | 'low';
export interface Triage { category: string; urgency: Urgency; target: string; reasons: string[]; vendor: string | null }

const CATEGORY_WORDS: [string, string[]][] = [
  ['Gas', ['gas', 'carbon monoxide', 'pilot light']],
  ['Plumbing', ['leak', 'leaking', 'pipe', 'faucet', 'drain', 'clog', 'blocked', 'toilet', 'sink', 'shower', 'water heater', 'hot water', 'flood', 'water']],
  ['Electrical', ['outlet', 'socket', 'power', 'breaker', 'fuse', 'wiring', 'sparking', 'light', 'switch']],
  ['AC & Heating', ['ac ', 'a/c', 'air condition', 'cooling', 'heating', 'furnace', 'thermostat', 'heat ']],
  ['Appliance', ['fridge', 'refrigerator', 'washer', 'dryer', 'oven', 'stove', 'microwave', 'dishwasher']],
  ['Doors & Locks', ['lock', 'key', 'door', 'window', 'latch', 'locked out']],
  ['Pest', ['roach', 'cockroach', 'ants', 'mice', 'mouse', 'rat', 'bugs', 'pest', 'bed bug']],
  ['Walls & Roof', ['ceiling', 'wall', 'roof', 'crack', 'damp', 'mold', 'paint', 'floor']],
  ['Cleaning', ['clean', 'cleaning', 'trash', 'garbage']],
];

const EMERGENCY: [RegExp, string][] = [
  [/(smell|smells|smelling|leak|leaking)[^.]{0,30}\bgas\b|\bgas\b[^.]{0,30}(smell|leak)/i, 'Gas smell reported'],
  [/(flood|flooding|water is everywhere|water everywhere|burst pipe|pipe burst)/i, 'Flooding or burst pipe'],
  [/(spark|sparking|sparks|burning smell|smoke|on fire|fire)/i, 'Fire or electrical hazard'],
  [/(no heat|heater (is )?(broken|not working)) .*(freezing|winter)|freezing/i, 'No heat in cold weather'],
  [/locked out/i, 'Locked out'],
];

const URGENT: [RegExp, string][] = [
  [/no hot water|water heater (is )?not|heater not/i, 'No hot water or heating'],
  [/(ac|a\/c|air conditioning)[^.]{0,25}(not cooling|broken|not working|down)|not cooling/i, 'No cooling'],
  [/(toilet|drain|sink)[^.]{0,25}(blocked|clogged|not draining)|blocked|clogged/i, 'Blocked drain or toilet'],
  [/leak|leaking|dripping/i, 'Active leak'],
  [/no power|power (is )?out|tripping/i, 'Power problem'],
  [/(fridge|refrigerator|freezer)[^.]{0,20}not cool/i, 'Food at risk'],
  [/lock[^.]{0,20}stuck|key does not turn|cannot lock/i, 'Security risk'],
];

const LOW = /(scratch|no rush|whenever|small|minor|cosmetic|paint touch|not urgent|when you can)/i;

const TARGET: Record<Urgency, string> = { emergency: '1 hour', urgent: '4 hours', normal: '1 day', low: '3 days' };

// Sample team used in the demo only.
const TEAM: Record<string, string> = {
  Plumbing: 'Reliable Rooter Plumbing', Electrical: 'Bright Spark Electric', 'AC & Heating': 'CoolAir HVAC Services', Appliance: 'Bright Spark Electric',
  Gas: 'SafeFlame Gas & Heating', 'Doors & Locks': 'Lone Star Lock & Key', 'Walls & Roof': 'Lone Star Lock & Key', Pest: 'FreshHome Cleaning & Pest', Cleaning: 'FreshHome Cleaning & Pest', Other: 'FreshHome Cleaning & Pest',
};

export function triageLite(input: string): Triage | null {
  const text = ` ${input.toLowerCase().trim()} `;
  if (text.trim().length < 4) return null;

  let best = 'Other';
  let bestScore = 0;
  for (const [cat, words] of CATEGORY_WORDS) {
    const score = words.reduce((n, w) => n + (text.includes(w) ? (w.length > 4 ? 2 : 1) : 0), 0);
    if (score > bestScore) { best = cat; bestScore = score; }
  }

  const reasons: string[] = [];
  let urgency: Urgency = 'normal';
  const em = EMERGENCY.find(([re]) => re.test(input));
  if (em) {
    urgency = 'emergency'; reasons.push(em[1]);
    if (em[1].startsWith('Gas')) best = 'Gas';
    if (em[1].startsWith('Fire')) best = 'Electrical';
  } else {
    const ur = URGENT.filter(([re]) => re.test(input));
    if (ur.length) { urgency = 'urgent'; reasons.push(...ur.slice(0, 2).map((u) => u[1])); }
    else if (LOW.test(input)) { urgency = 'low'; reasons.push('Marked as minor or not urgent'); }
    else reasons.push('No urgency signals found');
  }
  if (bestScore > 0) reasons.push(`Matched ${best.toLowerCase()} wording`);
  return { category: best, urgency, target: TARGET[urgency], reasons, vendor: TEAM[best] ?? null };
}
