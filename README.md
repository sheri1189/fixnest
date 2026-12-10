# FixNest website

Marketing site for FixNest (property maintenance app). Next.js App Router, Tailwind v4, no admin panel.

## Run
```bash
npm install
cp .env.example .env.local   # then edit
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm test                     # content tests
```

## Env vars
- `NEXT_PUBLIC_SITE_URL` canonical URL (sitemap, OG, JSON-LD)
- `NEXT_PUBLIC_CONTACT_EMAIL` contact email (default placeholder `hello@fixnest.app`, change it)
- `NEXT_PUBLIC_PLAY_STORE_URL`, `NEXT_PUBLIC_IOS_URL` store links; empty means buttons show "Soon"

## Content
- Blog posts: `src/lib/blog.ts` (add an object to `POSTS`; blocks: h2, p, ul, ol, note, table)
- FAQ: `src/lib/faq.ts`; facts and site info: `src/lib/site.ts`
- Screenshots: `public/screens/` (captured from the FixNest app at 390x844, 2x; replace when the UI changes)
- Demo triage on the home page: `src/lib/triage-lite.ts` (simplified copy of the app's rules)

## Before launch
- Replace placeholder email and set the store links.
- Have `/privacy` and `/terms` reviewed by a lawyer; verify the voice-data and retention statements match the real app.
- The demo technicians and amounts on the home page are illustrative samples.
- Check that the privacy and terms wording matches how the real backend stores data.
