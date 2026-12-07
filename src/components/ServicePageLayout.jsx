import Link from 'next/link';
import { Phone, ShieldCheck, Search, FileText, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import ServicePromise from '@/components/ServicePromise';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import ApplianceIcon from '@/components/ApplianceIcon';
import JsonLd from '@/components/JsonLd';

// Shared layout for the single-appliance service pages (washing machine, fridge, AC).
// Each page passes its own content; the structure and styling live here so the pages stay consistent.

const SITE = 'https://www.smarttouchappliances.com';
const PHONE = '+919916207964';
const PHONE_LABEL = '+91 99162 07964';

const BRAND_LOGOS = {
  LG: '/brands/lg.svg',
  Samsung: '/brands/samsung.svg',
  Bosch: '/brands/bosch.svg',
  Panasonic: '/brands/panasonic.svg',
  Siemens: '/brands/siemens.svg',
  Hitachi: '/brands/hitachi.svg',
  Toshiba: '/brands/toshiba.svg',
  Daikin: '/brands/daikin.svg',
  Voltas: '/brands/voltas.svg',
};

const ALL_SERVICES = [
  { label: 'Washing Machine Repair', icon: 'washer', href: '/services/washing-machine', sub: 'Front load • Top load • Semi-automatic' },
  { label: 'Refrigerator Repair', icon: 'fridge', href: '/services/refrigerator', sub: 'Single door • Double door • Side-by-side' },
  { label: 'AC Service & Repair', icon: 'ac', href: '/services/ac-service', sub: 'Split AC • Window AC • Inverter' },
];

const promises = [
  { Icon: Search, label: '₹199 inspection' },
  { Icon: FileText, label: 'Estimate before work' },
  { Icon: ShieldCheck, label: '365 days warranty' },
];

function CallButton({ className = '' }) {
  return (
    <a
      href={`tel:${PHONE}`}
      className={`btn-blue-primary px-7 py-3.5 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 ${className}`}
    >
      <Phone className="w-4 h-4 fill-white shrink-0" aria-hidden="true" />
      <span>Call {PHONE_LABEL}</span>
    </a>
  );
}

function WhatsAppButton({ text, className = '' }) {
  return (
    <a
      href={`https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-7 py-3.5 rounded-full text-sm sm:text-base flex items-center justify-center gap-2 transition-colors ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>WhatsApp</span>
    </a>
  );
}

export default function ServicePageLayout({
  path,
  icon,
  name,          // short name used in headings, e.g. "Washing Machine"
  eyebrow,
  title,         // h1 before the highlighted "in Bangalore"
  intro,
  types,         // model types covered, e.g. ['Front load', 'Top load']
  brands,        // brand names; logos used where we have them
  problems,      // [{ Icon, title, symptom, fix }]
  faqs,          // [{ q, a }]
  whatsappText,
}) {
  const lowerName = name === 'AC' ? 'AC' : name.toLowerCase();
  const related = ALL_SERVICES.filter((s) => s.href !== path);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services` },
      { '@type': 'ListItem', position: 3, name: `${name} Repair`, item: `${SITE}${path}` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <div className="space-y-12 sm:space-y-20 pb-12 sm:pb-20 pt-3 sm:pt-6 bg-white text-stone-900">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3 sm:space-y-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-xs font-semibold text-stone-600">
            <li><Link href="/" className="hover:text-sky-700">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
            <li><Link href="/services" className="hover:text-sky-700">Services</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
            <li aria-current="page" className="text-stone-900">{name}</li>
          </ol>
        </nav>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-50 via-white to-sky-100 border border-sky-100 p-5 sm:p-10 lg:p-14">
          {/* Large faint appliance drawing behind the text */}
          <ApplianceIcon
            name={icon}
            className="pointer-events-none absolute -right-10 -bottom-10 w-64 h-64 sm:w-80 sm:h-80 opacity-[0.07] lg:hidden"
          />

          <div className="relative grid lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-12 items-center">
            <div className="space-y-4 sm:space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-sky-200 pl-1.5 pr-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-900 shadow-xs">
                <span className="w-7 h-7 rounded-full bg-sky-50 flex items-center justify-center">
                  <ApplianceIcon name={icon} className="w-5 h-5" />
                </span>
                {eyebrow}
              </span>

              <h1 className="text-[30px] leading-[1.1] sm:text-5xl lg:text-[56px] font-black tracking-tight text-stone-900">
                {title} <span className="text-sky-700">in Bangalore</span>
              </h1>

              <p className="text-stone-700 text-base sm:text-lg leading-relaxed max-w-xl">{intro}</p>

              <ul className="flex flex-wrap gap-2">
                {promises.map(({ Icon, label }) => (
                  <li key={label} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1.5 text-xs sm:text-sm font-semibold text-stone-800">
                    <Icon className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <CallButton />
                <WhatsAppButton text={whatsappText} />
              </div>
            </div>

            {/* What we cover */}
            <div className="rounded-2xl bg-white border border-stone-200 shadow-[0_12px_40px_-12px_rgba(3,105,161,0.25)] p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-4">
                <span className="w-16 h-16 shrink-0 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center" aria-hidden="true">
                  <ApplianceIcon name={icon} className="w-11 h-11" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-700">What we repair</p>
                  <p className="text-lg font-extrabold text-stone-900 leading-tight">{name} types</p>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {types.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm font-semibold text-stone-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>

              <div className="border-t border-stone-200 pt-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-600">Brands we repair</p>
                <ul className="grid grid-cols-3 gap-2">
                  {brands.map((b) => (
                    <li key={b} className="h-11 rounded-lg border border-stone-200 bg-white flex items-center justify-center px-2">
                      {BRAND_LOGOS[b] ? (
                        <img src={BRAND_LOGOS[b]} alt={b} className="max-h-5 max-w-full w-auto object-contain" />
                      ) : (
                        <span className="text-sm font-black tracking-tight text-[#0055a5]">{b}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems we fix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-10">
        <div className="sm:text-center max-w-2xl sm:mx-auto space-y-2">
          <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">Common problems</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900">{name} problems we fix</h2>
          <p className="text-stone-700 text-sm sm:text-base">
            Find the problem you are seeing. Our technician checks it at your home and tells you the cost before starting.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {problems.map(({ Icon, title, symptom, fix }) => (
            <li key={title} className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 hover:border-sky-300 hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center group-hover:bg-sky-700 group-hover:text-white transition-colors" aria-hidden="true">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="text-base sm:text-lg font-bold text-stone-900 leading-tight">{title}</h3>
              </div>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-stone-500">What you notice</dt>
                  <dd className="text-stone-800 mt-0.5">{symptom}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-stone-500">What we do</dt>
                  <dd className="text-stone-800 mt-0.5">{fix}</dd>
                </div>
              </dl>
              <p className="mt-auto pt-4 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                365 days warranty on the repair
              </p>
            </li>
          ))}

          {/* Catch-all: full-width strip under the problem cards */}
          <li className="sm:col-span-2 lg:col-span-3 flex flex-col md:flex-row md:items-center md:justify-between gap-5 rounded-2xl bg-stone-900 text-white p-5 sm:p-6">
            <div>
              <h3 className="text-lg font-bold leading-tight">Problem not listed?</h3>
              <p className="text-stone-300 text-sm leading-relaxed mt-1.5">
                Tell us what your {lowerName} is doing. We will send a technician to find the fault.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 shrink-0 md:w-72">
              <a href={`tel:${PHONE}`} className="rounded-full bg-white text-stone-900 hover:bg-sky-50 px-3 py-3 text-sm font-extrabold flex items-center justify-center gap-2 transition-colors">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call
              </a>
              <a
                href={`https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-emerald-600 hover:bg-emerald-500 px-3 py-3 text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </li>
        </ul>
      </section>

      {/* Pricing promise */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <ServicePromise />
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="sm:text-center space-y-2">
          <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">FAQ</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900">{name} repair questions</h2>
        </div>
        <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group p-4 sm:p-5">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-bold text-stone-900">
                {q}
                <ChevronRight className="w-5 h-5 shrink-0 text-stone-500 transition-transform group-open:rotate-90" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-sm text-stone-700 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-sky-800 text-white p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <ApplianceIcon name={icon} className="pointer-events-none absolute -right-8 -top-8 w-56 h-56 opacity-10" />
          <div className="relative space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">Book {name === 'AC' ? 'an' : 'a'} {lowerName} technician</h2>
            <p className="text-sky-100 text-sm sm:text-base">
              ₹199 inspection at your home. You get an estimate first, and the repair has a 365-day warranty.
            </p>
          </div>
          <div className="relative flex flex-col sm:flex-row gap-3 shrink-0">
            <a href={`tel:${PHONE}`} className="rounded-full bg-white text-sky-900 hover:bg-sky-50 px-7 py-3.5 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 transition-colors">
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              Call {PHONE_LABEL}
            </a>
            <WhatsAppButton text={whatsappText} className="!bg-emerald-600 hover:!bg-emerald-500" />
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
        <h2 className="text-lg sm:text-xl font-extrabold text-stone-900">Other appliances we repair</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {related.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="group flex items-center gap-3.5 rounded-2xl border border-stone-200 bg-white p-4 hover:border-sky-600 hover:shadow-md transition-all"
              >
                <span className="w-12 h-12 shrink-0 rounded-xl bg-stone-100 flex items-center justify-center" aria-hidden="true">
                  <ApplianceIcon name={s.icon} className="w-9 h-9" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-stone-900">{s.label}</span>
                  <span className="block text-xs font-medium text-stone-600">{s.sub}</span>
                </span>
                <ArrowRight className="w-5 h-5 text-sky-700 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
