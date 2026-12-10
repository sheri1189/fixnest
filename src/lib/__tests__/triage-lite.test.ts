import { describe, expect, it } from 'vitest';
import { triageLite } from '../triage-lite';

describe('triageLite', () => {
  it('returns null for empty input', () => expect(triageLite('  ')).toBeNull());
  it('flags a gas smell as an emergency', () => {
    const r = triageLite('I can smell gas near the stove and it is getting stronger')!;
    expect(r.urgency).toBe('emergency');
    expect(r.category).toBe('Gas');
    expect(r.target).toBe('1 hour');
  });
  it('flags flooding', () => expect(triageLite('water is everywhere in the kitchen')!.urgency).toBe('emergency'));
  it('treats a leak as urgent plumbing', () => {
    const r = triageLite('Kitchen sink is leaking under the cabinet')!;
    expect(r.category).toBe('Plumbing');
    expect(r.urgency).toBe('urgent');
  });
  it('marks minor repairs low', () => expect(triageLite('Small scratch on the wall paint, no rush')!.urgency).toBe('low'));
  it('suggests a technician', () => expect(triageLite('AC is not cooling')!.vendor).toBeTruthy());
});
