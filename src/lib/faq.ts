import type { QA } from '@/components/Faq';

export const FAQ: QA[] = [
  { q: 'What is FixNest?', a: 'FixNest is a maintenance app for landlords, property managers, tenants and technicians. Tenants describe a problem in plain words, FixNest works out the category and urgency, the right technician is assigned, and everyone follows the same live timeline until it is fixed.' },
  { q: 'Who uses the app?', a: 'There are three roles in one app. Property managers see the dashboard, requests, properties and vendors. Tenants report problems and follow them. Technicians receive jobs, accept or decline them, send estimates and finish the work.' },
  { q: 'How does the triage work?', a: 'When a request arrives, FixNest reads the message and picks one of ten categories and one of four urgency levels, and shows the reasons it used. Safety words such as a gas smell or flooding are always treated as emergencies. You can always change the category or assignment yourself.' },
  { q: 'Who gets assigned the job?', a: 'FixNest suggests the best available technician by matching the skill, then weighing rating, average response time and current workload. You can turn on auto-assign, or pick a technician yourself from the request.' },
  { q: 'Can I control spending?', a: 'Yes. Each property has an approval limit. When a technician sends an estimate above that limit, the job waits for your approval before work starts. Smaller estimates go ahead automatically.' },
  { q: 'Do tenants need to install anything or learn anything?', a: 'Tenants use the same app. Reporting is a message box with ten quick-report buttons, optional photos and a preferred visit time. They then follow progress, message the team and confirm the fix.' },
  { q: 'What do the analytics show?', a: 'Requests per week, what breaks most, urgency mix, first-response SLA, average resolution time, tenant ratings, spend per property, top technicians and units that keep having the same problem.' },
  { q: 'Does it work on iPhone and Android?', a: 'Yes. FixNest is built as one app for both iOS and Android. Store links appear on this page as soon as the app is live.' },
  { q: 'What about emergencies?', a: 'Emergencies get the shortest response target and a visible safety reminder. FixNest is not an emergency service: if anyone is in danger, call your local emergency number first, then report the problem in the app.' },
  { q: 'How do I delete my account?', a: 'Account deletion is available in the app’s Settings. You can also read how it works on our Support page. Our Privacy policy explains what is stored.' },
  { q: 'Is FixNest free?', a: 'Pricing will be shared at launch. If you want to hear first, email us and we will let you know when it is ready.' },
];
