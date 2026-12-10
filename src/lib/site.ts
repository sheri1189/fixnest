// One place for the facts that appear all over the site. Change them here.

export const SITE = {
  name: 'FixNest',
  tagline: 'Repairs sorted, not lost in chat.',
  description:
    'FixNest is a maintenance app for property managers, landlords, tenants and technicians. Tenants write the problem in plain words, FixNest checks how urgent it is, the right technician gets the job, and everyone sees live status.',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'hello@fixnest.app',
  // Paste the real store links in .env.local when the app is live. Until then the buttons show "Soon".
  playUrl: process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? '',
  iosUrl: process.env.NEXT_PUBLIC_IOS_URL ?? '',
  builtBy: 'Centumlogics',
  builtByUrl: 'https://centumlogics.com',
} as const;

// Facts taken from the product itself. Keep these true.
export const FACTS = {
  categories: ['Plumbing', 'Electrical', 'AC & Heating', 'Appliance', 'Gas', 'Doors & Locks', 'Walls & Roof', 'Pest', 'Cleaning', 'Other'],
  urgency: [
    { level: 'Emergency', target: '1 hour', note: 'Gas smell, flooding, sparking, no heat in winter' },
    { level: 'Urgent', target: '4 hours', note: 'No hot water, AC out in summer, leaks that are growing' },
    { level: 'Normal', target: '1 day', note: 'Most day-to-day repairs' },
    { level: 'Low', target: '3 days', note: 'Cosmetic issues and small requests' },
  ],
  roles: ['Property manager', 'Tenant', 'Technician'],
} as const;
