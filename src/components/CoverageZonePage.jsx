import Link from 'next/link';
import { MapPin, Phone, CheckCircle2, ChevronRight, Search, FileText, Home } from 'lucide-react';
import AreaCheckerWidget from '@/components/AreaCheckerWidget';
import ServicePromise from '@/components/ServicePromise';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import ApplianceIcon from '@/components/ApplianceIcon';
import { zones } from '@/lib/areas';

// Shared layout for the four zone pages under /coverage. Each page passes its zone slug and
// its own intro text. Keep the wording factual: no "hubs", "networks", "response teams",
// arrival times or technician counts unless the owner confirms them.

const PHONE = '+919916207964';
const PHONE_LABEL = '+91 99162 07964';

const services = [
  { title: 'Washing Machine Repair', icon: 'washer', href: '/services/washing-machine', sub: 'Front load • Top load • Semi-automatic' },
  { title: 'Refrigerator Repair', icon: 'fridge', href: '/services/refrigerator', sub: 'Single door • Double door • Side-by-side' },
  { title: 'AC Service & Repair', icon: 'ac', href: '/services/ac-service', sub: 'Split AC • Window AC • Inverter' },
];

const promises = [
  { Icon: Search, label: '₹199 inspection' },
  { Icon: FileText, label: 'Estimate before work' },
  { Icon: Home, label: 'Repair at home' },
];

export default function CoverageZonePage({ slug, intro }) {
  const zone = zones.find((z) => z.slug === slug);
  const others = zones.filter((z) => z.slug !== slug);
  const [first, second, third] = zone.localities;
  const whatsapp = `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(`Hi Smart Touch Appliances, I need a technician in ${zone.title}`)}`;

  const faqs = [
    {
      q: `Which areas of ${zone.title} do you cover?`,
      a: `We cover ${zone.localities.slice(0, -1).join(', ')} and ${zone.localities[zone.localities.length - 1]}. If your area is not listed, call or WhatsApp us and we will tell you if a technician can reach you.`,
    },
    {
      q: `How do I book a repair in ${first} or ${second}?`,
      a: `Call ${PHONE_LABEL} or send us a WhatsApp message with your appliance, the problem and your area. We will fix a time for a technician to visit your home.`,
    },
    {
      q: 'How much does a visit cost?',
      a: 'The inspection visit is a flat ₹199. After finding the fault, the technician gives you an estimate, and the repair starts only after you approve it.',
    },
    {
      q: `Do I need to bring my appliance anywhere in ${third}?`,
      a: 'No. The technician comes to your home and repairs the appliance there.',
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 pb-12 sm:pb-16 pt-4 sm:pt-8 bg-white text-stone-900">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-sky-50 via-white to-stone-100 border border-sky-100 p-6 sm:p-10 lg:p-12">
          <div className="max-w-3xl space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-stone-600">
              <Link href="/coverage" className="hover:text-sky-700 hover:underline">Areas we serve</Link>
              <span aria-hidden="true"> / </span>
              <span className="text-stone-800 font-semibold">{zone.title}</span>
            </nav>
            <h1 className="text-3xl sm:text-5xl font-black text-stone-900 tracking-tight leading-tight">
              Appliance Repair in <span className="text-sky-700">{zone.title}</span>
            </h1>
            <p className="text-stone-700 text-base sm:text-lg leading-relaxed">{intro}</p>
            <ul className="flex flex-wrap gap-2">
              {promises.map(({ Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-200 px-3.5 py-2 text-sm font-bold text-stone-800">
                  <Icon className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div data-track="zone_hero" className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a href={`tel:${PHONE}`} className="btn-blue-primary w-full sm:w-auto px-7 py-3.5 text-sm font-extrabold flex items-center justify-center gap-2">
                <Phone className="w-4 h-4 fill-white" aria-hidden="true" />
                <span>Call {PHONE_LABEL}</span>
              </a>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold w-full sm:w-auto px-7 py-3.5 rounded-full text-sm flex items-center justify-center gap-2 transition-colors">
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Localities */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        <h2 className="text-2xl font-bold text-stone-900">Localities we cover in {zone.title}</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {zone.localities.map((area) => (
            <li key={area} className="flex items-center gap-2 p-3 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold text-stone-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>{area}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-stone-600">Nearby area not listed? Call or WhatsApp us to check.</p>
      </section>

      {/* Services */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        <h2 className="text-2xl font-bold text-stone-900">What we repair in {zone.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s) => (
            <Link key={s.href} href={s.href} className="group rounded-2xl border border-stone-200 bg-white p-5 flex items-center gap-4 hover:border-sky-300 hover:shadow-sm transition-all">
              <ApplianceIcon name={s.icon} className="w-12 h-12 shrink-0" />
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-stone-900">{s.title}</h3>
                <p className="text-xs text-stone-600 mt-0.5">{s.sub}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-sky-700 shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <ServicePromise />
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5">
        <h2 className="text-2xl font-bold text-stone-900">Questions from {zone.title}</h2>
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {faqs.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-stone-900">
                {f.q}
                <ChevronRight className="w-5 h-5 text-stone-400 shrink-0 transition-transform group-open:rotate-90" aria-hidden="true" />
              </summary>
              <p className="mt-2 text-stone-700 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Other zones */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-4">
        <h2 className="text-xl font-bold text-stone-900">Other areas we serve</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {others.map((z) => (
            <Link key={z.slug} href={z.href} className="group rounded-xl border border-stone-200 bg-white p-4 hover:border-sky-300 transition-colors">
              <span className="flex items-center gap-2 font-bold text-stone-900">
                <MapPin className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                {z.title}
              </span>
              <span className="block text-xs text-stone-600 mt-1">{z.localities.slice(0, 3).join(', ')} and more</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <AreaCheckerWidget />
      </section>
    </div>
  );
}
