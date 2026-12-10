import type { Metadata } from 'next';
import { DocPage, Sec } from '@/components/Doc';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Terms of service', description: 'The terms for using FixNest.', alternates: { canonical: '/terms' } };

export default function Terms() {
  return (
    <DocPage eyebrow="Legal" title="Terms of service" intro="By creating an account or using FixNest, you agree to these terms. Please read them." updated="December 2026">
      <Sec title="Using FixNest">
        <p>FixNest helps property managers, landlords, tenants and technicians record, route and follow maintenance requests. You must provide accurate account information and keep your sign-in details safe. You are responsible for activity under your account.</p>
      </Sec>
      <Sec title="Not an emergency service">
        <p>FixNest is not an emergency service and does not replace calling your local emergency number. If anyone is in danger, such as a gas smell, fire or serious flooding, call emergency services first and report the problem afterwards.</p>
        <p>Categories, urgency levels, estimates and reports are tools to help you organise work. They are not legal, financial, safety-engineering or tax advice, and landlord and tenant obligations differ by location.</p>
      </Sec>
      <Sec title="Check automatic suggestions">
        <p>FixNest suggests a category, an urgency level and a technician automatically. These suggestions can be wrong. You are responsible for reviewing them and changing them when something is not right.</p>
      </Sec>
      <Sec title="Acceptable use">
        <ul>
          <li>Do not misuse the service, try to break it, or access other people’s data.</li>
          <li>Do not use FixNest for anything unlawful or to harass others.</li>
          <li>Do not reverse engineer or copy the app or its backend.</li>
        </ul>
      </Sec>
      <Sec title="Your data">
        <p>Your requests and records belong to you. Our <a href="/privacy">Privacy policy</a> explains how data is handled. You can delete your account from Settings at any time.</p>
      </Sec>
      <Sec title="Availability and changes">
        <p>We work to keep FixNest available and accurate, but we cannot promise it will always be uninterrupted or error free. We may change or discontinue features, and we may update these terms. Continuing to use FixNest after an update means you accept the new terms.</p>
      </Sec>
      <Sec title="Limits of liability">
        <p>To the extent the law allows, FixNest is provided as it is, and we are not liable for indirect or consequential losses arising from your use of the service. Nothing in these terms limits rights you have that cannot be limited by law.</p>
      </Sec>
      <Sec title="Contact">
        <p>Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </Sec>
    </DocPage>
  );
}
