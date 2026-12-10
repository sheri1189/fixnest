import type { Metadata } from 'next';
import { LifeBuoy, Mail, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { DocPage, Sec } from '@/components/Doc';
import { Faq } from '@/components/Faq';
import { FAQ } from '@/lib/faq';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Support', description: 'Get help with FixNest, and learn how to delete your account.', alternates: { canonical: '/support' } };

export default function Support() {
  return (
    <DocPage eyebrow="Support" title="We are here to help" intro="Quick answers below. If you still need a hand, send us an email.">
      <div className="grid gap-4 sm:grid-cols-2">
        <a href={`mailto:${SITE.email}`} className="glass group flex items-start gap-4 p-6 transition hover:border-amber/40">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber/15 text-amber"><Mail className="h-6 w-6" aria-hidden /></span>
          <span><span className="block text-lg font-bold group-hover:text-amber">Email support</span><span className="mt-1 block text-sm text-muted">{SITE.email}</span></span>
        </a>
        <Link href="/#faq" className="glass group flex items-start gap-4 p-6 transition hover:border-amber/40">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal/15 text-teal"><LifeBuoy className="h-6 w-6" aria-hidden /></span>
          <span><span className="block text-lg font-bold group-hover:text-amber">Read the FAQ</span><span className="mt-1 block text-sm text-muted">Triage, approvals, roles and more</span></span>
        </Link>
      </div>

      <Sec id="delete" title="Delete your account">
        <div className="flex items-start gap-3 rounded-2xl border border-line bg-white/[0.03] p-5">
          <Trash2 className="mt-1 h-5 w-5 shrink-0 text-red" aria-hidden />
          <p>Deleting your account removes it and the data stored with it. This cannot be undone.</p>
        </div>
        <ol>
          <li>Open FixNest and go to <b>Settings</b>.</li>
          <li>Scroll to the bottom and tap <b>Delete account</b>.</li>
          <li>Confirm. Your account is deleted.</li>
        </ol>
        <p>Cannot open the app? Email <a href={`mailto:${SITE.email}?subject=Delete%20my%20FixNest%20account`}>{SITE.email}</a> from the address you signed up with and we will help.</p>
      </Sec>

      <Sec title="Common questions">
        <Faq items={FAQ.slice(0, 5)} />
      </Sec>
    </DocPage>
  );
}
