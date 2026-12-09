import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import JsonLd from '@/components/JsonLd';

// One set of customer questions, shown on the home page and the contact page.
// Only facts the owner has confirmed: ₹199 inspection, estimate before work, pay after the
// job (cash, UPI, net banking, no cards), genuine spare parts, independent company,
// Bengaluru only. Don't add timings, warranties or ratings without checking with the owner.
//
// Pass `withSchema` on exactly one page (the home page), so Google sees the FAQ markup once.

export const faqs = [
  {
    q: 'Do you come to my home?',
    a: 'Yes. A technician visits your home, inspects the appliance and repairs it there. You do not need to take it anywhere.',
  },
  {
    q: 'What do you repair?',
    a: 'Washing machines (front load, top load and washer dryers), refrigerators (single door, double door, side-by-side and inverter) and ACs (split, window and inverter), from all major brands.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'We cover East, South, North, West and Central Bengaluru. You can check your locality on our Areas page, or call or WhatsApp us to confirm.',
    link: { href: '/coverage', label: 'See all areas' },
  },
  {
    q: 'How much does a repair cost?',
    a: 'The inspection visit is a flat ₹199. Once the technician finds the fault, you get an estimate for the repair, and work starts only after you approve it.',
  },
  {
    q: 'How do I pay?',
    a: 'You pay once the job is done, by cash, UPI (GPay, PhonePe, Paytm) or net banking. We do not accept credit or debit cards.',
  },
  {
    q: 'Do you use genuine spare parts?',
    a: 'Yes, we use genuine spare parts.',
  },
  {
    q: 'Are you an authorised service centre for any brand?',
    a: "No. Smart Touch Appliances is an independent company, not affiliated with or authorised by any manufacturer. If your appliance is still under the manufacturer's warranty, contact the manufacturer first, because a repair by anyone else may affect that warranty.",
  },
  {
    q: 'How do I book a technician?',
    a: 'Call +91 99162 07964, send us a WhatsApp message, or fill in the booking form on our contact page. Tell us the appliance, the problem and your area, and we will fix a time for the visit.',
    link: { href: '/contact#book', label: 'Book a visit' },
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

// align="left" lines the heading and list up with the page's other sections (contact page).
export default function Faq({ withSchema = false, id = 'faq', title = 'Frequently asked questions', align = 'center' }) {
  const left = align === 'left';
  return (
    <div id={id} className={`scroll-mt-24 max-w-3xl space-y-5 ${left ? '' : 'mx-auto'}`}>
      {withSchema && <JsonLd data={faqSchema} />}
      <div className={`space-y-2 ${left ? '' : 'text-center'}`}>
        <span className="block text-xs font-bold text-sky-700 uppercase tracking-wider">FAQ</span>
        <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">{title}</h2>
      </div>
      <div className="divide-y divide-stone-200 border-y border-stone-200">
        {faqs.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-stone-900 [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="w-5 h-5 text-stone-400 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-2 text-stone-700 leading-relaxed">
              {f.a}
              {f.link && (
                <>
                  {' '}
                  <Link href={f.link.href} className="font-bold text-sky-700 hover:underline">{f.link.label}</Link>
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
