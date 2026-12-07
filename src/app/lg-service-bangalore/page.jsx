import Link from 'next/link';
import { Phone, ChevronRight, Info, Search, FileText, ShieldCheck, CheckCircle2, ArrowRight, BadgeCheck, Wrench } from 'lucide-react';
import ServicePromise from '@/components/ServicePromise';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import ApplianceIcon from '@/components/ApplianceIcon';
import JsonLd from '@/components/JsonLd';

// LG appliance repair by Smart Touch Appliances, an independent repair service.
// The page uses a red accent by the owner's choice, inside the site's own layout and type.
// Do not copy LG's website design, and keep the independent / not-affiliated wording prominent:
// no LG logos, phone numbers or "service centre" / "authorised" claims.

const SITE = 'https://www.smarttouchappliances.com';
const PHONE = '+919916207964';
const PHONE_LABEL = '+91 99162 07964';
const WHATSAPP = `https://wa.me/919916207964?text=${encodeURIComponent('Hi Smart Touch Appliances, I need my LG appliance repaired')}`;

const DISCLAIMER = 'Smart Touch Appliances is an independent repair service. We are not affiliated with, or authorised by, LG Electronics.';

const promises = [
  { Icon: Search, label: '₹199 inspection' },
  { Icon: FileText, label: 'Estimate before work' },
  { Icon: ShieldCheck, label: '365 days warranty' },
];

// LG appliances we repair, with the LG model families our technicians work on
const appliances = [
  {
    id: 'washing-machine',
    title: 'LG Washing Machine',
    icon: 'washer',
    href: '/services/washing-machine',
    types: 'Front load • Top load • Washer dryer',
    families: ['AI Direct Drive', 'Inverter Direct Drive', '6 Motion', 'TurboWash', 'Steam wash'],
    faults: ['Direct Drive motor noise', 'Not spinning or draining', 'Door lock faults', 'Water leaks'],
  },
  {
    id: 'refrigerator',
    title: 'LG Refrigerator',
    icon: 'fridge',
    href: '/services/refrigerator',
    types: 'Single door • Double door • Side-by-side',
    families: ['Smart Inverter Compressor', 'Linear Compressor', 'Door Cooling+', 'Frost free', 'Side-by-side'],
    faults: ['Not cooling', 'Inverter compressor faults', 'Ice build-up', 'Gas leak and refill'],
  },
  {
    id: 'ac',
    title: 'LG Air Conditioner',
    icon: 'ac',
    href: '/services/ac-service',
    types: 'Split AC • Window AC',
    families: ['Dual Inverter', 'AI Dual Inverter', 'Split AC', 'Window AC'],
    faults: ['Weak cooling', 'CH error codes', 'Gas leak and refill', 'Water dripping'],
  },
];

// Common error codes on LG appliances. Meanings can vary by model, so the copy says "usually".
const errorGroups = [
  {
    id: 'washer-codes',
    label: 'Washing machine',
    icon: 'washer',
    codes: [
      { code: 'OE', meaning: 'Water is not draining: blocked filter, drain hose or pump.' },
      { code: 'IE', meaning: 'Water is not filling: tap closed, low pressure or inlet valve fault.' },
      { code: 'UE', meaning: 'Load is unbalanced, or the machine is not level.' },
      { code: 'dE', meaning: 'Door is not closing or locking properly.' },
      { code: 'LE', meaning: 'Motor is locked or overloaded.' },
      { code: 'PE', meaning: 'Water level (pressure) sensor fault.' },
      { code: 'tE', meaning: 'Heater or temperature sensor fault.' },
      { code: 'FE', meaning: 'Too much water in the drum (overflow).' },
    ],
  },
  {
    id: 'fridge-codes',
    label: 'Refrigerator',
    icon: 'fridge',
    codes: [
      { code: 'Er FF', meaning: 'Freezer fan is not running: ice on the fan or a motor fault.' },
      { code: 'Er CF', meaning: 'Condenser fan fault, so the compressor runs hot.' },
      { code: 'Er IF', meaning: 'Ice maker fan fault.' },
      { code: 'Er dH', meaning: 'Defrost heater or defrost sensor fault, so ice builds up.' },
      { code: 'Er rS', meaning: 'Fridge compartment temperature sensor fault.' },
      { code: 'Er FS', meaning: 'Freezer temperature sensor fault.' },
      { code: 'Er CO', meaning: 'Display and main board are not communicating.' },
    ],
  },
  {
    id: 'ac-codes',
    label: 'Air conditioner',
    icon: 'ac',
    codes: [
      { code: 'CH 01', meaning: 'Indoor room temperature sensor fault.' },
      { code: 'CH 02', meaning: 'Indoor coil (pipe) temperature sensor fault.' },
      { code: 'CH 05', meaning: 'Indoor and outdoor units are not communicating.' },
      { code: 'CH 10', meaning: 'Indoor fan motor is locked or faulty.' },
      { code: 'CH 21', meaning: 'Outdoor inverter board or compressor overcurrent.' },
      { code: 'CH 38', meaning: 'Low gas: usually a refrigerant leak.' },
      { code: 'CH 61', meaning: 'Outdoor coil is overheating: dirty condenser or poor airflow.' },
      { code: 'CH 67', meaning: 'Outdoor fan motor is locked or faulty.' },
    ],
  },
];

const faqs = [
  {
    q: 'Are you an LG authorised service centre?',
    a: 'No. Smart Touch Appliances is an independent repair service and is not affiliated with or authorised by LG Electronics. Our technicians repair LG appliances at your home with a ₹199 inspection charge, an estimate before any work, and a 365-day warranty on our repair.',
  },
  {
    q: 'My LG appliance is still under LG warranty. Should I call you?',
    a: 'If your appliance is still covered by the LG manufacturer warranty, contact LG first, because repair by an independent technician may affect that warranty. For appliances out of warranty, we can visit and repair it at your home.',
  },
  {
    q: 'Can you fix LG error codes like OE, Er FF or CH 38?',
    a: 'Yes. Our technician diagnoses the fault behind the error code at your home, gives you an estimate, and repairs it only after you approve.',
  },
  {
    q: 'Do you repair LG Direct Drive and inverter models?',
    a: 'Yes. We repair LG Direct Drive washing machines, Smart Inverter and Linear Compressor refrigerators, and Dual Inverter ACs.',
  },
  {
    q: 'How much does an LG repair cost?',
    a: 'The inspection visit is a flat ₹199. After finding the fault, the technician gives you an estimate for the repair before any work begins.',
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

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services` },
    { '@type': 'ListItem', position: 3, name: 'LG Appliance Repair', item: `${SITE}/lg-service-bangalore` },
  ],
};

function CallButton({ className = '' }) {
  return (
    <a
      href={`tel:${PHONE}`}
      className={`rounded-full bg-red-700 hover:bg-red-800 text-white shadow-[0_4px_14px_rgba(185,28,28,0.25)] px-7 py-3.5 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 transition-colors ${className}`}
    >
      <Phone className="w-4 h-4 fill-white shrink-0" aria-hidden="true" />
      <span>Call {PHONE_LABEL}</span>
    </a>
  );
}

function WhatsAppButton({ className = '' }) {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className={`bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-7 py-3.5 rounded-full text-sm sm:text-base flex items-center justify-center gap-2 transition-colors ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>WhatsApp</span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="sm:text-center max-w-2xl sm:mx-auto space-y-2">
      <span className="text-xs font-bold text-red-700 uppercase tracking-wider">{eyebrow}</span>
      <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900">{title}</h2>
      {intro && <p className="text-stone-700 text-sm sm:text-base">{intro}</p>}
    </div>
  );
}

export default function LGServiceBangalorePage() {
  return (
    <div className="space-y-12 sm:space-y-20 pb-12 sm:pb-20 pt-3 sm:pt-6 bg-white text-stone-900">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-3 sm:space-y-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-xs font-semibold text-stone-600">
            <li><Link href="/" className="hover:text-red-700">Home</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
            <li><Link href="/services" className="hover:text-red-700">Services</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
            <li aria-current="page" className="text-stone-900">LG Appliance Repair</li>
          </ol>
        </nav>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-50 via-white to-stone-100 border border-red-100 p-5 sm:p-10 lg:p-14">
          <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-center">
            <div className="space-y-4 sm:space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-red-200 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-red-800 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-red-600" aria-hidden="true" />
                Independent LG appliance repair
              </span>

              <h1 className="text-[30px] leading-[1.1] sm:text-5xl lg:text-[56px] font-black tracking-tight text-stone-900">
                LG Appliance Repair <span className="text-red-700">in Bangalore</span>
              </h1>

              <p className="text-stone-700 text-base sm:text-lg leading-relaxed max-w-xl">
                Our technicians repair LG washing machines, fridges and ACs at your home, including Direct Drive and inverter models.
              </p>

              <ul className="flex flex-wrap gap-2">
                {promises.map(({ Icon, label }) => (
                  <li key={label} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1.5 text-xs sm:text-sm font-semibold text-stone-800">
                    <Icon className="w-4 h-4 text-red-700 shrink-0" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <CallButton />
                <WhatsAppButton />
              </div>

              <p className="flex items-start gap-2 rounded-xl bg-white/80 border border-stone-200 px-3.5 py-3 text-xs sm:text-sm text-stone-700">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-stone-500" aria-hidden="true" />
                <span>{DISCLAIMER}</span>
              </p>
            </div>

            {/* LG appliances we repair */}
            <div className="rounded-2xl bg-white border border-stone-200 shadow-[0_12px_40px_-12px_rgba(185,28,28,0.22)] p-3 sm:p-4">
              <p className="px-2 pt-1 pb-2 text-xs font-bold uppercase tracking-wider text-stone-600">LG appliances we repair</p>
              <ul className="divide-y divide-stone-100">
                {appliances.map((a) => (
                  <li key={a.id}>
                    <a
                      href={`#${a.id}`}
                      className="group flex items-center gap-3.5 rounded-xl p-2.5 hover:bg-red-50 transition-colors"
                    >
                      <span className="w-14 h-14 shrink-0 rounded-xl bg-stone-100 group-hover:bg-white flex items-center justify-center" aria-hidden="true">
                        <ApplianceIcon name={a.icon} className="w-10 h-10" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold text-stone-900 leading-tight">{a.title}</span>
                        <span className="block text-xs font-medium text-stone-600 mt-0.5">{a.types}</span>
                      </span>
                      <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-red-700 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* LG models and technology we work on */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-10">
        <SectionHeading
          eyebrow="LG models we repair"
          title="We know LG's technology"
          intro="Our technicians work on LG's inverter motors and compressors every day, from Direct Drive washers to Dual Inverter ACs."
        />

        <ul className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {appliances.map((a) => (
            <li key={a.id} id={a.id} className="scroll-mt-24 flex flex-col rounded-2xl border border-stone-200 bg-white overflow-hidden">
              <div className="flex items-center gap-3.5 bg-stone-50 border-b border-stone-200 p-5">
                <span className="w-14 h-14 shrink-0 rounded-xl bg-white border border-stone-200 flex items-center justify-center" aria-hidden="true">
                  <ApplianceIcon name={a.icon} className="w-10 h-10" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-stone-900 leading-tight">{a.title}</h3>
                  <p className="text-xs font-semibold text-red-700 mt-0.5">{a.types}</p>
                </div>
              </div>

              <div className="p-5 space-y-5 flex-1 flex flex-col">
                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" /> Models
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {a.families.map((f) => (
                      <li key={f} className="rounded-full bg-red-50 border border-red-100 px-2.5 py-1 text-xs font-semibold text-red-900">{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    <Wrench className="w-3.5 h-3.5" aria-hidden="true" /> Common repairs
                  </p>
                  <ul className="space-y-1.5">
                    {a.faults.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm font-medium text-stone-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={a.href}
                  className="group mt-auto flex items-center justify-between border-t border-stone-200 pt-4 text-sm font-extrabold text-red-700 hover:text-red-800"
                >
                  All {a.title.replace('LG ', '').toLowerCase().replace('air conditioner', 'AC')} repairs
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* LG error codes */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
        <SectionHeading
          eyebrow="Error codes"
          title="LG error codes explained"
          intro="Seeing a code on the display? Here is what it usually means. Meanings can vary by model."
        />

        <nav aria-label="Error code groups" className="flex flex-wrap sm:justify-center gap-2">
          {errorGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white pl-1.5 pr-4 py-1.5 text-sm font-bold text-stone-800 hover:border-red-300 hover:bg-red-50 transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center" aria-hidden="true">
                <ApplianceIcon name={g.icon} className="w-5 h-5" />
              </span>
              {g.label}
            </a>
          ))}
        </nav>

        <div className="space-y-8">
          {errorGroups.map((g) => (
            <div key={g.id} id={g.id} className="scroll-mt-24 space-y-3">
              <h3 className="text-lg font-extrabold text-stone-900">LG {g.label.toLowerCase().replace('air conditioner', 'AC')} codes</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {g.codes.map(({ code, meaning }) => (
                  <div key={code} className="flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-3">
                    <dt className="min-w-[4.25rem] h-12 shrink-0 rounded-lg bg-stone-900 text-red-300 font-mono font-extrabold text-base flex items-center justify-center px-2">
                      {code}
                    </dt>
                    <dd className="text-sm text-stone-700 leading-snug">{meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-stone-700">
          Code still showing after a restart?{' '}
          <a href={`tel:${PHONE}`} className="font-bold text-red-700 hover:underline">Call us</a>
          {' '}and our technician will diagnose it at your home.
        </p>
      </section>

      {/* LG warranty or us? */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
        <SectionHeading eyebrow="Before you book" title="LG warranty or us?" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-6 space-y-3">
            <span className="inline-block rounded-full bg-stone-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-stone-700">Still under LG warranty</span>
            <h3 className="text-lg font-bold text-stone-900">Contact LG first</h3>
            <p className="text-sm text-stone-700 leading-relaxed">
              If your appliance is still covered by LG&apos;s manufacturer warranty, contact LG directly. A repair by an independent technician may affect that warranty.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-5 sm:p-6 space-y-3">
            <span className="inline-block rounded-full bg-red-700 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Out of warranty</span>
            <h3 className="text-lg font-bold text-stone-900">Call Smart Touch Appliances</h3>
            <p className="text-sm text-stone-700 leading-relaxed">
              We repair it at your home for a ₹199 inspection charge, give you an estimate before any work, and cover our repair with a 365-day warranty.
            </p>
            <a href={`tel:${PHONE}`} className="inline-flex items-center gap-1.5 text-sm font-extrabold text-red-700 hover:text-red-800">
              <Phone className="w-4 h-4" aria-hidden="true" /> {PHONE_LABEL}
            </a>
          </div>
        </div>
      </section>

      {/* Pricing promise */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <ServicePromise />
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        <SectionHeading eyebrow="FAQ" title="LG repair questions" />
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
        <div className="rounded-3xl bg-stone-900 text-white p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">Book an LG repair technician</h2>
            <p className="text-stone-300 text-sm sm:text-base">
              ₹199 inspection at your home. You get an estimate first, and the repair has a 365-day warranty.
            </p>
            <p className="text-stone-400 text-xs pt-1">{DISCLAIMER}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <CallButton />
            <WhatsAppButton className="!bg-emerald-600 hover:!bg-emerald-500" />
          </div>
        </div>
      </section>
    </div>
  );
}
