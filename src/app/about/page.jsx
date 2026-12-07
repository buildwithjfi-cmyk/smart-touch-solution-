import Link from 'next/link';
import {
  Phone, Mail, ShieldCheck, Search, FileText, Wrench, Home, MapPin, CheckCircle2, ChevronRight, BadgeCheck, MessageCircle,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import ApplianceIcon from '@/components/ApplianceIcon';
import JsonLd from '@/components/JsonLd';

// Only state facts that are true for the business. Do not add founding years, team sizes,
// customer counts, ratings or "authorised" claims unless the owner confirms them.

export const metadata = {
  alternates: { canonical: '/about' },
  title: 'About Smart Touch Appliances | Doorstep Appliance Repair in Bangalore',
  description: 'Smart Touch Appliances is an independent doorstep repair service for washing machines, refrigerators and ACs across Bengaluru. ₹199 inspection, estimate before work, 365 days warranty. Call +91 99162 07964.',
};

const SITE = 'https://www.smarttouchappliances.com';
const PHONE = '+919916207964';
const PHONE_LABEL = '+91 99162 07964';
const EMAIL = 'smarttouchappliance@gmail.com';
const WHATSAPP = `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent('Hi Smart Touch Appliances, I want to know more')}`;

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: `${SITE}/about`,
  name: 'About Smart Touch Appliances',
  about: { '@id': `${SITE}/#business` },
  description: 'Smart Touch Appliances is an independent company providing doorstep appliance repair in Bengaluru. It is not affiliated with any appliance manufacturer.',
};

const promises = [
  { Icon: Search, label: '₹199 inspection' },
  { Icon: FileText, label: 'Estimate before work' },
  { Icon: ShieldCheck, label: '365 days warranty' },
];

const services = [
  { title: 'Washing Machine Repair', icon: 'washer', href: '/services/washing-machine', sub: 'Front load • Top load • Semi-automatic' },
  { title: 'Refrigerator Repair', icon: 'fridge', href: '/services/refrigerator', sub: 'Single door • Double door • Side-by-side' },
  { title: 'AC Service & Repair', icon: 'ac', href: '/services/ac-service', sub: 'Split AC • Window AC • Inverter' },
];

const steps = [
  { Icon: MessageCircle, title: 'You call or WhatsApp us', desc: 'Tell us the appliance, the problem and your area. We fix a time for the visit.' },
  { Icon: Home, title: 'A technician visits your home', desc: 'No need to carry the appliance anywhere. The repair happens at your doorstep.' },
  { Icon: Search, title: 'Inspection for ₹199', desc: 'The technician finds the exact fault. A flat ₹199 inspection charge covers the visit and diagnosis.' },
  { Icon: FileText, title: 'You approve the estimate', desc: 'You get a clear estimate before any work. Nothing is repaired until you say yes.' },
  { Icon: Wrench, title: 'Repair with 365 days warranty', desc: 'We fix it with genuine spare parts. If the same problem comes back within a year, re-inspection is free.' },
];

const commitments = [
  'The price is agreed before the work starts.',
  'Genuine spare parts are used for repairs.',
  'Every repair is covered by a 365 day warranty.',
  'Free re-inspection if the same fault returns during the warranty.',
  'The repair is done at your home, in front of you.',
  'You can reach us directly by phone or WhatsApp.',
];

const zones = [
  { title: 'East Bangalore', href: '/coverage/east-bangalore', areas: 'Indiranagar, Whitefield, Marathahalli, Bellandur' },
  { title: 'South Bangalore', href: '/coverage/south-bangalore', areas: 'Koramangala, HSR Layout, JP Nagar, Electronic City' },
  { title: 'North Bangalore', href: '/coverage/north-bangalore', areas: 'Hebbal, Yelahanka, Kalyan Nagar, Hennur' },
  { title: 'West & Central Bangalore', href: '/coverage/west-bangalore', areas: 'Malleshwaram, Rajajinagar, Vijayanagar, MG Road' },
];

const brands = ['LG', 'Samsung', 'Bosch', 'IFB', 'Panasonic', 'Siemens', 'Hitachi', 'Toshiba', 'Daikin', 'Voltas'];

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="space-y-2 max-w-2xl">
      <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">{eyebrow}</span>
      <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">{title}</h2>
      {intro && <p className="text-stone-700 leading-relaxed">{intro}</p>}
    </div>
  );
}

function ContactButtons({ track }) {
  return (
    <div data-track={track} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <a href={`tel:${PHONE}`} className="btn-blue-primary w-full sm:w-auto px-7 py-3.5 text-sm font-extrabold flex items-center justify-center gap-2">
        <Phone className="w-4 h-4 fill-white" aria-hidden="true" />
        <span>Call {PHONE_LABEL}</span>
      </a>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold w-full sm:w-auto px-7 py-3.5 rounded-full text-sm flex items-center justify-center gap-2 transition-colors">
        <WhatsAppIcon className="w-4 h-4" />
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="space-y-12 sm:space-y-20 pb-12 sm:pb-16 pt-4 sm:pt-8 bg-white text-stone-900">
      <JsonLd data={aboutSchema} />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-sky-50 via-white to-stone-100 border border-sky-100 p-6 sm:p-10 lg:p-14">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-sky-200 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-800 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-sky-600" aria-hidden="true" />
              About us • An independent company
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-stone-900 tracking-tight leading-tight">
              Appliance repair that comes <span className="text-sky-700">to your home</span>
            </h1>
            <p className="text-stone-700 text-base sm:text-xl leading-relaxed">
              Smart Touch Appliances is an independent company providing doorstep appliance repair in Bengaluru. Our technicians repair washing machines, refrigerators and ACs at your home, tell you the price before they start, and stand behind every repair for a full year.
            </p>
            <ul className="flex flex-wrap gap-2">
              {promises.map(({ Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-200 px-3.5 py-2 text-sm font-bold text-stone-800">
                  <Icon className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <ContactButtons track="about_hero" />
            <p className="flex items-center gap-2 text-sm text-stone-700">
              <Mail className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
              <span>Email: <a href={`mailto:${EMAIL}`} className="font-bold text-sky-700 hover:underline">{EMAIL}</a></span>
            </p>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-3 space-y-4">
          <SectionHeading eyebrow="Who we are" title="An independent local company, not a call centre" />
          <p className="text-stone-700 leading-relaxed">
            When a washing machine stops spinning or a fridge stops cooling, you want someone who can come over, find the fault and fix it, without hauling the appliance to a shop or waiting days for a callback. That is what we do.
          </p>
          <p className="text-stone-700 leading-relaxed">
            You call or message us directly, and a technician comes to your home across Bengaluru. They inspect the appliance, explain what is wrong and give you an estimate. You decide whether to go ahead. There are no hidden charges and no work done without your approval.
          </p>
          <p className="text-stone-700 leading-relaxed">
            Smart Touch Appliances is an independent company. We are owned and run on our own, and we are not part of, or a franchise of, any appliance brand. We are a service-area business: we do not run a walk-in shop, because every repair happens at the customer&apos;s doorstep.
          </p>
        </div>

        <aside className="lg:col-span-2 rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-7 space-y-4 self-start">
          <h3 className="flex items-center gap-2 text-lg font-bold text-stone-900">
            <BadgeCheck className="w-5 h-5 text-sky-700" aria-hidden="true" />
            Our commitments
          </h3>
          <ul className="space-y-2.5">
            {commitments.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm text-stone-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <Link href="/about/pricing-policy" className="inline-flex items-center gap-1 text-sm font-bold text-sky-700 hover:underline">
            Read our pricing &amp; warranty policy <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </aside>
      </section>

      {/* What we repair */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <SectionHeading eyebrow="What we repair" title="Three appliances, done properly" intro="We focus on the appliances we know best, so our technicians carry the right tools and parts for them." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group rounded-2xl border border-stone-200 bg-white p-5 flex items-center gap-4 hover:border-sky-300 hover:shadow-sm transition-all"
            >
              <ApplianceIcon name={s.icon} className="w-14 h-14 shrink-0" />
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-stone-900">{s.title}</h3>
                <p className="text-xs text-stone-600 mt-0.5">{s.sub}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-sky-700 shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      {/* How a repair works */}
      <section className="bg-stone-50 border-y border-stone-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeading eyebrow="How it works" title="From your call to a working appliance" />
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

      {/* Where we work */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <SectionHeading eyebrow="Where we work" title="Across Bengaluru" intro="Our technicians cover all four zones of the city. Not sure if your area is included? Call or WhatsApp us and we will tell you straight away." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {zones.map((z) => (
            <Link key={z.href} href={z.href} className="group rounded-2xl border border-stone-200 bg-white p-5 space-y-2 hover:border-sky-300 transition-colors">
              <h3 className="flex items-center gap-2 font-bold text-stone-900">
                <MapPin className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                {z.title}
              </h3>
              <p className="text-sm text-stone-600">{z.areas} and nearby</p>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 group-hover:underline">
                See all areas <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Independent repairer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          <div className="space-y-3">
            <SectionHeading eyebrow="Brands we repair" title="Independent, and open about it" />
            <p className="text-stone-700 leading-relaxed">
              We repair appliances from all major brands. Smart Touch Appliances is an independent company. We are not affiliated with, or authorised by, any appliance manufacturer, and we are not a brand&apos;s service centre.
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

      {/* Closing call to action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl sm:rounded-3xl bg-stone-900 text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black">Appliance not working?</h2>
            <p className="text-stone-300">Call or WhatsApp us. A technician can come to your home, inspect it for ₹199 and give you an estimate before any work.</p>
            <p className="text-stone-300 text-sm">Or email <a href={`mailto:${EMAIL}`} className="font-bold text-white hover:underline">{EMAIL}</a></p>
          </div>
          <ContactButtons track="about_cta" />
        </div>
      </section>
    </div>
  );
}
