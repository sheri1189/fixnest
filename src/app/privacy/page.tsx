import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage, Sec } from '@/components/Doc';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy policy', description: 'What FixNest collects, why, and how you can delete it.', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <DocPage eyebrow="Legal" title="Privacy policy" intro="FixNest is a maintenance app for property managers, landlords, tenants and technicians. This page explains what we collect, why, and the choices you have." updated="December 2026">
      <Sec title="What we collect">
        <ul>
          <li><b>Account details:</b> your name, email address and phone number, and your sign-in credentials, which are stored securely.</li>
          <li><b>Property information:</b> buildings, units and which tenant lives where, entered by the property manager.</li>
          <li><b>Maintenance requests:</b> the problem descriptions, photos, preferred visit times, messages, estimates, costs, ratings and the timeline of each request.</li>
          <li><b>Settings:</b> your theme and notification choices, and for technicians, their availability.</li>
        </ul>
      </Sec>
      <Sec title="How we use it">
        <p>To run FixNest for you: routing requests, suggesting a category, urgency and technician, notifying the people involved, and building the reports and analytics a manager sees. We use your email to verify your account and to contact you about your account or the service.</p>
        <p>We do not sell your personal data.</p>
      </Sec>
      <Sec title="Who can see what">
        <p>A request is visible to the property manager responsible for it, to the tenant who reported it, and to the technician assigned to it. Tenants and technicians see only what relates to them. Contact details are shared with the people who need them to complete the job.</p>
      </Sec>
      <Sec title="Automatic suggestions">
        <p>When a request arrives, the text is analysed to suggest a category and urgency level. These are suggestions to help you work faster, and you can change them.</p>
      </Sec>
      <Sec title="Photos and notifications">
        <p>Photos you attach are used only to document the problem. The app asks for camera, photo library and notification permissions only when you use those features, and you can turn them off in your phone settings.</p>
      </Sec>
      <Sec title="Where your data is kept">
        <p>Your account and requests are stored in a database operated for FixNest. Data is protected in transit, and access is limited to what is needed to run and support the service.</p>
      </Sec>
      <Sec id="delete" title="Your choices and deleting your data">
        <ul>
          <li>You can edit or cancel your own requests in the app.</li>
          <li>You can delete your account from <b>Settings, then Delete account</b>. This removes your account and the data stored with it.</li>
          <li>If you cannot access the app, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will help you delete your account.</li>
        </ul>
        <p>More on this in <Link href="/support#delete">Support</Link>.</p>
      </Sec>
      <Sec title="Children">
        <p>FixNest is not directed at children under 13, and we do not knowingly collect their personal information.</p>
      </Sec>
      <Sec title="Changes">
        <p>If we change this policy in a meaningful way, we will update the date at the top of this page and, where appropriate, tell you in the app.</p>
      </Sec>
      <Sec title="Contact">
        <p>Questions about privacy: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </Sec>
    </DocPage>
  );
}
