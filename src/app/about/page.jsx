import Link from 'next/link';
import { Search, FileText, Wrench, MessageCircle, Wallet, MapPin } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import SectionHeading from '@/components/SectionHeading';
import ApplianceIcon from '@/components/ApplianceIcon';

// The one About page. It also holds the pricing policy (#pricing): /about/pricing-policy
// redirects here. Say each thing once on this page.
// Only state facts that are true for the business. Do not add founding years, team sizes,
// customer counts, ratings, warranties or "authorised" claims unless the owner confirms them.
//
// Order: who we are → what we repair and where → how a repair works and what it costs
// (pricing policy) → independent company.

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

// Appliance types the owner has confirmed (see also the FAQ).
const appliances = [
  { icon: 'washer', name: 'Washing machines', types: 'Front load, top load and washer dryers', href: '/services/washing-machine' },
  { icon: 'fridge', name: 'Fridges', types: 'Single door, double door, side-by-side and inverter', href: '/services/refrigerator' },
  { icon: 'ac', name: 'ACs', types: 'Split, window and inverter', href: '/services/ac-service' },
];

const zones = [
  { name: 'East Bangalore', href: '/coverage/east-bangalore' },
  { name: 'South Bangalore', href: '/coverage/south-bangalore' },
  { name: 'North Bangalore', href: '/coverage/north-bangalore' },
  { name: 'West & Central Bangalore', href: '/coverage/west-bangalore' },
];

const brands = ['LG', 'Samsung', 'Bosch', 'IFB', 'Whirlpool', 'Panasonic', 'Siemens', 'Hitachi', 'Toshiba', 'Daikin', 'Voltas'];

// How a repair works, step by step. This is also our pricing policy.
const steps = [
  {
    Icon: MessageCircle,
    title: 'You call or WhatsApp us',
    desc: 'Tell us the appliance, the problem and your area, and we fix a time for the visit.',
  },
  {
    Icon: Search,
    title: '₹199 inspection at your home',
    desc: 'The technician finds the fault. The flat ₹199 charge covers the visit and the diagnosis.',
  },
  {
    Icon: FileText,
    title: 'An estimate before any work',
    desc: 'The technician tells you what the repair will cost. Nothing is repaired until you approve it.',
  },
  {
    Icon: Wrench,
    title: 'Repair with genuine spare parts',
    desc: 'The repair is done at your home.',
  },
  {
    Icon: Wallet,
    title: 'You pay once the job is done',
    desc: 'Pay by cash, UPI (GPay, PhonePe, Paytm) or net banking. We do not accept credit or debit cards.',
  },
];

export default function AboutPage() {
  return (
    <div className="pb-12 sm:pb-16 bg-white text-stone-900">
      {/* 1. Who we are */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-12 sm:pb-16 space-y-4">
        <span className="block text-xs font-bold text-sky-700 uppercase tracking-wider">About us</span>
        <h1 className="max-w-3xl text-3xl sm:text-5xl font-black text-stone-900 tracking-tight leading-tight">
          Appliance repair that comes <span className="text-sky-700">to your home</span>
        </h1>
        <p className="max-w-3xl text-stone-700 text-base sm:text-lg leading-relaxed">
          Smart Touch Appliances is a local repair company in Bengaluru. When a washing machine stops spinning or a fridge stops cooling, our technician comes to your home, finds the fault and fixes it there, so you don&apos;t have to carry the appliance to a shop. When you call, you talk to us directly.
        </p>
      </header>

      {/* 2. What we repair and where */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16 space-y-6">
        <SectionHeading title="What we repair and where" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <ul className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {appliances.map((a) => (
              <li key={a.name}>
                <Link
                  href={a.href}
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-5 hover:border-sky-300 hover:shadow-sm transition-all"
                >
                  <ApplianceIcon name={a.icon} className="w-12 h-12" />
                  <span className="font-bold text-stone-900 group-hover:text-sky-700">{a.name}</span>
                  <span className="text-sm text-stone-600 leading-relaxed">{a.types}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-2 rounded-2xl border border-stone-200 bg-stone-50 p-5 space-y-3">
            <h3 className="flex items-center gap-2 font-bold text-stone-900">
              <MapPin className="w-5 h-5 text-sky-700" aria-hidden="true" />
              Across Bengaluru
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 text-sm">
              {zones.map((z) => (
                <li key={z.href}>
                  <Link href={z.href} className="font-semibold text-sky-700 hover:underline">{z.name}</Link>
                </li>
              ))}
            </ul>
            <p className="text-sm text-stone-600">We have no walk-in shop. Every repair is done at your home.</p>
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-stone-900">Brands we repair</h3>
          <ul className="flex flex-wrap gap-2">
            {brands.map((b) => (
              <li key={b} className="rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2 text-sm font-bold text-stone-700">{b}</li>
            ))}
          </ul>
          <p className="text-xs text-stone-500">Brand names are trademarks of their respective owners and are used only to describe the appliances we repair.</p>
        </div>
      </section>

      {/* 3. How a repair works = pricing policy (footer "Pricing Policy" links to #pricing) */}
      <section id="pricing" className="scroll-mt-24 bg-stone-50 border-y border-stone-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeading
            title="How a repair works and what it costs"
            intro="These steps are also our pricing policy. There are no hidden charges."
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

      {/* 4. Independent company */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 space-y-4">
        <SectionHeading title="An independent company" />
        <div className="max-w-3xl space-y-3 text-stone-700 leading-relaxed">
          <p>
            Smart Touch Appliances is not affiliated with, authorised by or a franchise of any appliance manufacturer, and we are not a brand&apos;s service centre.
          </p>
          <p>
            If your appliance is still under the manufacturer&apos;s warranty, contact the manufacturer first, because a repair by anyone else may affect that warranty. Once it is out of warranty, we can help.
          </p>
        </div>
      </section>

      {/* No closing call-to-action here: the footer banner right below has Call and WhatsApp. */}
      <JsonLd data={aboutSchema} />
    </div>
  );
}
