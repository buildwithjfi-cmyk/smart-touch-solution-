import Link from 'next/link';
import { Phone, CheckCircle2, ChevronRight, Search, FileText, ShieldCheck, Home } from 'lucide-react';
import HeroCarousel from '@/components/HeroCarousel';
import AreaCheckerWidget from '@/components/AreaCheckerWidget';
import HowWeWork from '@/components/HowWeWork';
import BrandLogos from '@/components/BrandLogos';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import ApplianceIcon from '@/components/ApplianceIcon';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';

export const metadata = {
  alternates: { canonical: '/' },
  title: 'Washing Machine, Fridge & AC Repair in Bangalore | Smart Touch Appliances',
  description: 'Doorstep washing machine, fridge and AC repair across Bangalore. ₹199 inspection and an estimate before any work. Call +91 99162 07964.',
};

const SITE = 'https://www.smarttouchappliances.com';

// Tells Google who we are, what we fix and where. Keep in sync with the visible page.
const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE}/#business`,
  name: 'Smart Touch Appliances',
  url: SITE,
  logo: `${SITE}/logo.png`,
  image: `${SITE}/hero-cover.webp`,
  telephone: '+91-99162-07964',
  email: 'smarttouchappliance@gmail.com',
  priceRange: '₹₹',
  description: 'Doorstep repair for washing machines, refrigerators and ACs across Bangalore. ₹199 inspection and an estimate before any work.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  // Service-area business: no walk-in shop, so no street address is published.
  areaServed: { '@type': 'City', name: 'Bengaluru' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Doorstep Appliance Repair',
    itemListElement: [
      ['Washing Machine Repair', '/services/washing-machine'],
      ['Refrigerator Repair', '/services/refrigerator'],
      ['AC Service & Repair', '/services/ac-service'],
    ].map(([name, path]) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name, url: `${SITE}${path}`, areaServed: 'Bengaluru' },
    })),
  },
};

// Tells Google the site's name, shown above the page title in search results
// (otherwise Google falls back to the domain). Must stay on the home page only.
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Smart Touch Appliances',
  alternateName: ['Smart Touch', 'SmartTouch Appliances'],
  url: `${SITE}/`,
  publisher: { '@id': `${SITE}/#business` },
};

export default function HomePage() {
  const mainServices = [
    {
      title: 'Washing Machine',
      icon: 'washer',
      sub: 'Front load • Top load',
      desc: 'Not spinning, leaking, noisy drum or a dead control board? We fix it at your home.',
      href: '/services/washing-machine',
      highlights: ['Motor & spin', 'PCB board', 'Leaks & noise'],
    },
    {
      title: 'Refrigerator',
      icon: 'fridge',
      sub: 'Single door • Double door • Side-by-side',
      desc: 'Not cooling, compressor clicking or ice build-up. Repaired on the spot.',
      href: '/services/refrigerator',
      highlights: ['Not cooling', 'Gas refill', 'Compressor'],
    },
    {
      title: 'Air Conditioner',
      icon: 'ac',
      sub: 'Split AC • Window AC • Inverter',
      desc: 'Weak cooling, water dripping or gas leaks. Foam jet service and repairs.',
      href: '/services/ac-service',
      highlights: ['Jet service', 'Gas leak & refill', 'Inverter PCB'],
    },
  ];

  const applianceTiles = [
    { label: 'Washer', icon: 'washer', href: '/services/washing-machine' },
    { label: 'Fridge', icon: 'fridge', href: '/services/refrigerator' },
    { label: 'AC', icon: 'ac', href: '/services/ac-service' },
  ];

  const promises = [
    { Icon: Search, label: '₹199 inspection' },
    { Icon: FileText, label: 'Estimate first' },
    { Icon: Home, label: 'Repair at home' },
  ];

  return (
    <div className="space-y-10 sm:space-y-16 pb-12 sm:pb-16 sm:pt-8 bg-white text-stone-900">
      {/* Hero: mobile first.
          Phones and tablets: the headline sits on the lower part of the photo over a dark fade;
          the appliance picker, promises and buttons follow below the photo.
          Desktop (lg+): the photo fills the card and all the text sits beside the technician.
          Below lg the wrappers use `contents`, so the photo and headline share one grid cell. */}
      <section data-track="hero" className="sm:max-w-7xl sm:mx-auto sm:px-6">
        <div className="relative overflow-hidden grid grid-cols-1 bg-white sm:bg-stone-100 sm:rounded-3xl lg:flex lg:items-center lg:min-h-[540px]">
          <HeroCarousel />

          {/* Dark fade behind the headline (phones and tablets only) */}
          <div
            className="lg:hidden col-start-1 row-start-1 z-[1] pointer-events-none bg-gradient-to-t from-black/90 from-0% via-black/65 via-45% to-black/0 to-85%"
            aria-hidden="true"
          />

          <div className="contents lg:block lg:relative lg:z-10 lg:w-full lg:px-12 lg:py-10">
            <div className="contents lg:block lg:max-w-xl lg:space-y-4">
              <div className="col-start-1 row-start-1 self-end relative z-10 px-4 pb-5 sm:px-10 sm:pb-9 sm:max-w-[34rem] lg:max-w-none lg:p-0 space-y-2 sm:space-y-2.5 [text-shadow:0_1px_2px_rgba(0,0,0,0.6),0_2px_12px_rgba(0,0,0,0.35)] lg:[text-shadow:none]">
                <p className="inline-block rounded-full bg-sky-700 px-2.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white [text-shadow:none] lg:bg-transparent lg:p-0 lg:text-sky-700">Doorstep repair in Bangalore</p>
                <h1 className="text-[28px] leading-[1.15] sm:text-5xl font-extrabold text-white lg:text-stone-900 tracking-tight">
                  Appliance repair <span className="text-sky-200 lg:text-sky-700">at your doorstep</span>
                </h1>
                <p className="text-white font-medium lg:text-stone-800 text-[15px] sm:text-lg leading-snug sm:leading-relaxed">
                  Our technician comes to your home and repairs it on the spot.<span className="hidden sm:inline"> No need to carry it anywhere.</span>
                </p>
              </div>

              <div className="row-start-2 px-4 pt-5 pb-2 sm:px-10 sm:pt-8 sm:pb-10 lg:p-0 space-y-5 lg:space-y-4">
              {/* Appliance picker: one row of three round icons, fits a 360px phone without scrolling */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold text-stone-900">What needs fixing?</h2>
                {/* Desktop: sit side by side at their own width, so the last icon never runs onto the photo */}
                <ul className="grid grid-cols-3 gap-1 sm:gap-3 lg:flex lg:gap-6">
                  {applianceTiles.map((tile) => (
                    <li key={tile.href}>
                      <Link
                        href={tile.href}
                        className="group flex flex-col items-center gap-1.5 py-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                      >
                        <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-stone-100 sm:bg-white lg:shadow-md flex items-center justify-center group-hover:bg-sky-50 group-active:scale-95 transition-all">
                          <ApplianceIcon name={tile.icon} className="w-9 h-9 sm:w-10 sm:h-10" />
                        </span>
                        <span className="text-[11px] sm:text-[13px] font-semibold text-stone-800 text-center leading-tight">{tile.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing promise: desktop only here; phones and tablets show it under the brand ticker */}
              <ul className="hidden lg:flex gap-5">
                {promises.map(({ Icon, label }) => (
                  <li key={label} className="flex items-center gap-1.5 text-sm font-semibold text-stone-900">
                    <Icon className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>

              {/* Calls to action: desktop only. Phones and tablets have the sticky Call/WhatsApp bottom bar. */}
              <div className="hidden lg:flex flex-row gap-4 pt-1">
                <a
                  href="tel:+919916207964"
                  className="btn-blue-primary px-4 sm:px-8 py-3.5 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5 fill-white shrink-0" />
                  <span>Call +91 99162 07964</span>
                </a>
                <a
                  href="https://wa.me/919916207964?text=Hi%20Smart%20Touch%20Appliances,%20I%20need%20doorstep%20appliance%20repair"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-4 sm:px-8 py-3.5 rounded-full flex items-center justify-center gap-2 text-sm sm:text-base transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands we repair: logo ticker */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <BrandLogos />
      </section>

      {/* Pricing promise for phones and tablets, right under the brand ticker */}
      <section className="lg:hidden !mt-6 max-w-7xl mx-auto px-4 sm:px-6" aria-label="Our promise">
        <ul className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
          {promises.map(({ Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-1 rounded-xl bg-stone-100 px-1 py-3 text-xs sm:text-sm font-semibold text-stone-800">
              <Icon className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />
              <span className="leading-tight">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* How We Work */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <HowWeWork />
      </section>

      {/* Main Services Grid: one tappable card per appliance, single column on phones */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-10">
        <div className="sm:text-center max-w-3xl sm:mx-auto space-y-1.5 sm:space-y-2">
          <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">Doorstep Repair</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900">Doorstep Appliance Repair Services</h2>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
          {mainServices.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group h-full flex flex-col rounded-2xl border border-stone-200 bg-white p-3 sm:p-5 hover:border-sky-600 hover:shadow-md active:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-14 h-14 shrink-0 rounded-2xl bg-stone-100 flex items-center justify-center" aria-hidden="true">
                    <ApplianceIcon name={item.icon} className="w-10 h-10" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base sm:text-lg font-bold text-stone-900 leading-tight">{item.title} Repair</h3>
                    <p className="text-xs font-medium text-stone-600 mt-0.5">{item.sub}</p>
                  </div>
                  <ChevronRight className="sm:hidden w-5 h-5 text-stone-400 shrink-0" aria-hidden="true" />
                </div>

                <p className="hidden sm:block text-stone-700 text-sm leading-relaxed mt-3">{item.desc}</p>

                <ul className="hidden sm:flex flex-wrap gap-1.5 mt-3" aria-label="Common repairs">
                  {item.highlights.map((feat) => (
                    <li key={feat} className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <span className="hidden sm:block mt-auto pt-4">
                  <span className="flex items-center justify-between border-t border-stone-200 pt-3 text-sm font-extrabold text-sky-700 group-hover:text-sky-800">
                    View repairs &amp; book
                    <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}

          {/* Catch-all card: fills the empty slot in the 3-column desktop grid.
              Hidden on phones/tablets, where the sticky bottom bar already offers Call/WhatsApp. */}
          <li className="hidden lg:flex rounded-2xl bg-stone-100 p-5 flex-col">
            <h3 className="text-lg font-bold text-stone-900 leading-tight">Not sure what&apos;s wrong?</h3>
            <p className="text-stone-700 text-sm leading-relaxed mt-2">
              Tell us the appliance and the problem. We&apos;ll send a technician to check it at your home.
            </p>
            <div className="mt-auto pt-4 grid grid-cols-2 gap-2">
              <a
                href="tel:+919916207964"
                className="btn-blue-primary px-3 py-3 text-sm font-extrabold flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 fill-white" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href="https://wa.me/919916207964?text=Hi%20Smart%20Touch%20Appliances,%20I%20need%20an%20appliance%20repaired"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-3 py-3 rounded-full text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </li>
        </ul>
      </section>

      {/* Locality Coverage Checker Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <AreaCheckerWidget />
      </section>

      {/* FAQ: the same questions as the contact page; the FAQ structured data lives here only */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <Faq withSchema />
      </section>

      {/* Last child so the page's space-y spacing doesn't push the hero down */}
      <JsonLd data={websiteSchema} />
      <JsonLd data={businessSchema} />
    </div>
  );
}
