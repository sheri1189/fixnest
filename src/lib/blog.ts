// Blog posts live here as plain data, so the site needs no database and no admin panel.
// To add a post: copy one object, change the slug, and add it to POSTS. The pages sort by date.

export type Block =
  | { t: 'h2'; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'note'; title: string; text: string }
  | { t: 'table'; head: string[]; rows: string[][] };

export const CATEGORIES = ['Maintenance', 'Landlords', 'Tenants', 'Guides'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // YYYY-MM-DD
  minutes: number;
  takeaways: string[];
  body: Block[];
}

export const GENERAL_NOTE = 'General information about property maintenance, not legal advice. Landlord and tenant rules differ by location, so check the rules that apply to you.';

export const POSTS: Post[] = [
  {
    slug: 'how-to-triage-maintenance-requests',
    title: 'How to triage maintenance requests without losing your evenings',
    excerpt: 'Not every repair is equally urgent, but a long inbox makes everything look the same. A simple four-level system keeps emergencies first and the rest calm.',
    category: 'Maintenance',
    date: '2026-12-09',
    minutes: 5,
    takeaways: [
      'Sort every request into one of four urgency levels the moment it arrives.',
      'Safety problems come first, whatever else is waiting.',
      'A response target for each level makes “on time” measurable.',
    ],
    body: [
      { t: 'p', text: 'When requests arrive by text, call and email, everything feels urgent because everything arrives in the same place. The first job is not to fix anything. It is to decide how fast each request needs a response.' },
      { t: 'h2', text: 'Four levels are enough' },
      { t: 'table', head: ['Level', 'Examples', 'First response'], rows: [
        ['Emergency', 'Gas smell, flooding, sparking outlet, no heat in freezing weather', 'Within 1 hour'],
        ['Urgent', 'No hot water, AC out in summer, growing leak, blocked toilet', 'Within 4 hours'],
        ['Normal', 'Most day-to-day repairs', 'Within 1 day'],
        ['Low', 'Cosmetic issues, small requests', 'Within 3 days'],
      ] },
      { t: 'p', text: 'The exact targets are yours to choose. What matters is that they exist and that you can see, at a glance, which requests are about to miss them.' },
      { t: 'h2', text: 'Read for danger first' },
      { t: 'p', text: 'Scan each message for words that mean someone could get hurt or the building could be damaged: gas, smoke, sparks, flooding, burst pipe, locked out at night. Those skip the line. Everything else can wait for a calm look.' },
      { t: 'note', title: 'Safety reminder', text: 'If anyone is in danger, the first step is to call your local emergency number, not to log a request. Report the repair afterwards.' },
      { t: 'h2', text: 'Capture the same details every time' },
      { t: 'ul', items: [
        'Which unit and which room.',
        'What the tenant sees, hears or smells, in their own words.',
        'A photo when it helps.',
        'When someone can let the technician in.',
      ] },
      { t: 'p', text: 'A request with those four details can be handed to a technician without a single follow-up call. That is where most of the time is saved.' },
      { t: 'h2', text: 'Let software do the sorting' },
      { t: 'p', text: 'Reading and labeling forty messages a week is exactly the sort of work a tool can do. FixNest reads each tenant message, picks the category and urgency, shows its reasons and starts the response clock, and you only step in to correct it.' },
    ],
  },
  {
    slug: 'what-to-include-in-a-repair-request',
    title: 'What to include in a repair request so it gets fixed faster',
    excerpt: 'A vague message means a second visit. A clear one means the technician arrives with the right part. Five details make the difference.',
    category: 'Tenants',
    date: '2026-12-07',
    minutes: 4,
    takeaways: [
      'Say where the problem is and what you can see or hear.',
      'A photo or a ten-second video saves a diagnostic visit.',
      'Give times when someone can be home.',
    ],
    body: [
      { t: 'p', text: '“The sink is broken” could mean a drip, a clog, a loose tap or a burst pipe. The technician cannot tell which truck to send, so the first visit becomes a look-around and the real fix waits for a second one.' },
      { t: 'h2', text: 'The five details' },
      { t: 'ol', items: [
        'Location: unit number and room, such as “Unit 201, kitchen”.',
        'What is wrong: “water drips from the pipe under the sink”, not “sink broken”.',
        'Since when, and whether it is getting worse.',
        'A photo or short video, with the problem in the frame.',
        'Times someone can let the technician in, or whether it is fine to enter.',
      ] },
      { t: 'h2', text: 'Safety first' },
      { t: 'p', text: 'If you smell gas, see smoke, see sparks or have flooding, move to safety and call your local emergency number. Then tell your property manager.' },
      { t: 'note', title: 'Tip', text: 'Say what you already tried. “I reset the breaker twice” saves the technician from trying it first.' },
      { t: 'p', text: 'In FixNest you write all of this like a text message, add a photo, and see right away how the request was understood before you send it.' },
    ],
  },
  {
    slug: 'approval-limits-for-repairs',
    title: 'Approval limits: how landlords keep repairs moving and costs sane',
    excerpt: 'Approving every invoice slows everything down. Approving none risks surprises. A per-property limit sits in the middle.',
    category: 'Landlords',
    date: '2026-12-04',
    minutes: 4,
    takeaways: [
      'Set a dollar limit per property, based on its typical repairs.',
      'Below the limit the technician proceeds. Above it, you approve first.',
      'Review the limit every few months against real spend.',
    ],
    body: [
      { t: 'p', text: 'Two bad extremes exist. In one, the manager approves every job and tenants wait days for a $40 fix. In the other, technicians do whatever they think is right and invoices arrive as a surprise. An approval limit is the sensible middle.' },
      { t: 'h2', text: 'How it works' },
      { t: 'ul', items: [
        'You set a limit for each property, for example $200.',
        'The technician sends an estimate after looking at the problem.',
        'At or below the limit, work can start right away.',
        'Above it, the job waits until you approve, and the technician is told when you do.',
      ] },
      { t: 'h2', text: 'Choosing the number' },
      { t: 'p', text: 'Look at the last quarter of repairs for each building. A limit that covers most routine jobs but catches the unusual ones is about right. Older buildings with frequent small repairs usually deserve a higher limit than new ones.' },
      { t: 'note', title: 'Keep a record', text: 'Estimates, approvals and final costs belong on the request itself, so you can answer “who approved this and when?” later.' },
      { t: 'p', text: 'FixNest stores the limit per property and flags estimates that need approval on your dashboard.' },
    ],
  },
  {
    slug: 'spotting-repeat-maintenance-problems',
    title: 'How to spot a repeat problem before it becomes an expensive one',
    excerpt: 'The same fix three times is not three repairs. It is a signal. Here is how to notice it and what to do next.',
    category: 'Landlords',
    date: '2026-12-02',
    minutes: 4,
    takeaways: [
      'Track problems by unit and category, not just by date.',
      'Three of the same issue in 90 days usually means replace, not repair.',
      'Show tenants the plan so they know it is being taken seriously.',
    ],
    body: [
      { t: 'p', text: 'Each repair looks reasonable on its own. A faucet that drips again, an AC that stops again, a drain that clogs again. Seen one at a time, you pay each invoice and move on. Seen together, they tell you the part is worn out.' },
      { t: 'h2', text: 'What to look for' },
      { t: 'ul', items: [
        'The same category in the same unit more than twice in 90 days.',
        'The same technician returning for the same fault.',
        'Several units in one building reporting the same problem.',
      ] },
      { t: 'h2', text: 'What to do about it' },
      { t: 'ol', items: [
        'Compare the total spent on repairs with the price of replacing the item.',
        'Ask the technician whether a repair can still last, and get that in writing on the request.',
        'Tell the tenant what will happen and when.',
      ] },
      { t: 'p', text: 'This only works if the history is easy to see. FixNest groups requests by unit and category and lists repeat problems on the dashboard, so you do not have to dig through old messages.' },
    ],
  },
  {
    slug: 'working-with-maintenance-technicians',
    title: 'Working well with technicians: a short guide for property managers',
    excerpt: 'Good technicians are hard to find and easy to lose. A few simple habits make you the client they prioritize.',
    category: 'Guides',
    date: '2026-11-28',
    minutes: 5,
    takeaways: [
      'Send complete jobs: address, problem, photos and access times.',
      'Let them decline a job, so the ones they accept get done.',
      'Pay on time and rate the work honestly.',
    ],
    body: [
      { t: 'p', text: 'A technician with a full week chooses which calls to answer. Clients who send clear jobs, answer questions fast and pay promptly end up near the top of that list.' },
      { t: 'h2', text: 'Make every job easy to accept' },
      { t: 'ul', items: [
        'The full address, unit and a contact for access.',
        'What the tenant described, in their own words, plus photos.',
        'Whether it is an emergency, with the reason.',
      ] },
      { t: 'h2', text: 'Let them say no' },
      { t: 'p', text: 'A job pushed on someone who cannot do it is a job that does not get done. Letting technicians accept or decline, and reassigning quickly when they decline, is faster in the end.' },
      { t: 'h2', text: 'Be clear about money' },
      { t: 'p', text: 'Agree how estimates work, what needs approval and when you pay. Put estimates and final costs on the job, so nobody argues from memory.' },
      { t: 'note', title: 'Feedback matters', text: 'Tenant ratings and response times show you who to send the next job to. Look at them every month.' },
    ],
  },
];

export function getPost(slug: string) { return POSTS.find((p) => p.slug === slug); }
export function sortedPosts() { return [...POSTS].sort((a, b) => b.date.localeCompare(a.date)); }
export function related(p: Post, n = 3) {
  const same = sortedPosts().filter((x) => x.slug !== p.slug && x.category === p.category);
  const rest = sortedPosts().filter((x) => x.slug !== p.slug && x.category !== p.category);
  return [...same, ...rest].slice(0, n);
}
export function fmtPostDate(d: string) { return new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
export function slugify(t: string) { return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
