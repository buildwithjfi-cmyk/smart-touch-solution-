import Link from 'next/link';
import { Search, FileText, Wrench, MessageCircle, Wallet, MapPin, Home } from 'lucide-react';
import JsonLd from '@/components/JsonLd';

// The one About page. It also holds the pricing policy (#pricing): /about/pricing-policy
// redirects here. Say each thing once on this page.
// Only state facts that are true for the business. Do not add founding years, team sizes,
// customer counts, ratings, warranties or "authorised" claims unless the owner confirms them.

export const metadata = {
  alternates: { canonical: '/about' },
  title: 'About Us & Pricing | Smart Touch Appliances Bangalore',
  description: 'Smart Touch Appliances is an independent company repairing washing machines, fridges and ACs at your home across Bengaluru. ₹199 inspection, an estimate before any work, and you pay once the job is done.',
};

const SITE = 'https://www.smarttouchappliances.com';

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: `${SITE}/about`,
  name: 'About Smart Touch Appliances',
  about: { '@id': `${SITE}/#business` },
  description: 'Smart Touch Appliances is an independent company providing doorstep appliance repair in Bengaluru. It is not affiliated with any appliance manufacturer.',
};

const glance = [
  {
    Icon: Wrench,
    label: 'What we repair',
    body: (
      <>
        <Link href="/services/washing-machine" className="font-bold text-sky-700 hover:underline">Washing machines</Link>,{' '}
        <Link href="/services/refrigerator" className="font-bold text-sky-700 hover:underline">fridges</Link> and{' '}
        <Link href="/services/ac-service" className="font-bold text-sky-700 hover:underline">ACs</Link> from all major brands.
      </>
    ),
  },
  {
    Icon: MapPin,
    label: 'Where',
    body: (
      <>
        Across Bengaluru: East, South, North, West and Central.{' '}
        <Link href="/coverage" className="font-bold text-sky-700 hover:underline">See all areas</Link>
      </>
    ),
  },
  {
    Icon: Home,
    label: 'How',
    body: <>At your home. We are a service-area business with no walk-in shop.</>,
  },
];

// How a repair works, step by step. This is also our pricing policy.
const steps = [
  {
    Icon: MessageCircle,
    title: 'You call or WhatsApp us',
    desc: 'Tell us the appliance, the problem and your area. We fix a time for a technician to visit.',
  },
  {
    Icon: Search,
    title: '₹199 inspection at your home',
    desc: 'The technician finds the exact fault. The flat ₹199 inspection charge covers the visit and the diagnosis.',
  },
  {
    Icon: FileText,
    title: 'An estimate before any work',
    desc: 'You get a clear estimate for the repair. Nothing is repaired until you approve it.',
  },
  {
    Icon: Wrench,
    title: 'Repair with genuine spare parts',
    desc: 'Once you approve, the technician repairs the appliance at your home, using genuine spare parts.',
  },
  {
    Icon: Wallet,
    title: 'You pay once the job is done',
    desc: 'Pay by cash, UPI (GPay, PhonePe, Paytm) or net banking. We do not accept credit or debit cards.',
  },
];

const brands = ['LG', 'Samsung', 'Bosch', 'IFB', 'Whirlpool', 'Panasonic', 'Siemens', 'Hitachi', 'Toshiba', 'Daikin', 'Voltas'];

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="space-y-2 max-w-2xl">
      <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">{eyebrow}</span>
      <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">{title}</h2>
      {intro && <p className="text-stone-700 leading-relaxed">{intro}</p>}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="space-y-12 sm:space-y-20 pb-12 sm:pb-16 pt-4 sm:pt-8 bg-white text-stone-900">
      {/* Who we are */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-3 space-y-4">
          <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">About us</span>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 tracking-tight leading-tight">
            Appliance repair that comes <span className="text-sky-700">to your home</span>
          </h1>
          <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
            Smart Touch Appliances is a local repair company in Bengaluru. When a washing machine stops spinning or a fridge stops cooling, you want someone who can come over, find the fault and fix it, without hauling the appliance to a shop or waiting days for a callback. That is what we do.
          </p>
          <p className="text-stone-700 leading-relaxed">
            You speak to us directly, not to a call centre. A technician visits your home, explains what is wrong and tells you the price. You decide whether to go ahead, and nothing is repaired without your approval.
          </p>
        </div>

        <aside className="lg:col-span-2 rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-7 space-y-5">
          <h2 className="text-lg font-bold text-stone-900">At a glance</h2>
          <dl className="space-y-4">
            {glance.map(({ Icon, label, body }) => (
              <div key={label} className="flex gap-3">
                <Icon className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-stone-500">{label}</dt>
                  <dd className="text-stone-800 mt-0.5">{body}</dd>
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      {/* How a repair works = pricing policy */}
      <section id="pricing" className="scroll-mt-24 bg-stone-50 border-y border-stone-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeading
            eyebrow="How it works & pricing"
            title="How a repair works and what it costs"
            intro="This is our pricing policy. You know the cost before any work starts, and there are no hidden charges."
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map(({ Icon, title, desc }, i) => (
              <li key={title} className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-sky-700" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-black text-stone-400">STEP {i + 1}</span>
                </div>
                <h3 className="font-bold text-stone-900 leading-snug">{title}</h3>
                <p className="text-sm text-stone-700 leading-relaxed">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Independent company + brands */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          <div className="space-y-3">
            <SectionHeading eyebrow="Independent company" title="We repair all major brands, and we are open about who we are" />
            <p className="text-stone-700 leading-relaxed">
              Smart Touch Appliances is an independent company. We are not affiliated with, authorised by or a franchise of any appliance manufacturer, and we are not a brand&apos;s service centre.
            </p>
            <p className="text-stone-700 leading-relaxed">
              If your appliance is still under the manufacturer&apos;s warranty, contact the manufacturer first, because a repair by anyone else may affect that warranty. Once it is out of warranty, we can help.
            </p>
          </div>
          <div className="space-y-3 self-center">
            <ul className="flex flex-wrap gap-2">
              {brands.map((b) => (
                <li key={b} className="rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm font-bold text-stone-700">{b}</li>
              ))}
            </ul>
            <p className="text-[11px] text-stone-500">Brand names are trademarks of their respective owners and are used only to describe the appliances we repair.</p>
          </div>
        </div>
      </section>

      {/* No closing call-to-action here: the footer banner right below has Call and WhatsApp. */}
      <JsonLd data={aboutSchema} />
    </div>
  );
}
