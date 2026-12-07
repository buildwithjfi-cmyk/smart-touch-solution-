"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, ChevronRight, ChevronDown, HeartHandshake } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

// Footer link group: a tap-to-open section on phones, always open from md up.
function FooterSection({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-stone-200 md:border-0">
      <h4 className="text-stone-900 font-bold text-base md:mb-4 md:border-b md:border-stone-200 md:pb-2">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="md:hidden w-full flex items-center justify-between py-4 text-left"
        >
          <span>{title}</span>
          <ChevronDown className={`w-5 h-5 text-stone-500 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
        <span className="hidden md:block">{title}</span>
      </h4>
      <div className={`${open ? 'block' : 'hidden'} md:block pb-5 md:pb-0`}>{children}</div>
    </div>
  );
}

export default function Footer() {
  const popularAreas = [
    'Indiranagar', 'Koramangala', 'Whitefield', 'HSR Layout', 'Electronic City',
    'JP Nagar', 'Jayanagar', 'BTM Layout', 'Hebbal', 'Marathahalli',
    'Yelahanka', 'Sarjapur Road', 'Bellandur', 'Banashankari', 'Rajajinagar'
  ];

  return (
    <footer className="bg-stone-100 border-t border-stone-200 text-stone-700 text-sm">
      {/* Top Callout Banner */}
      <div data-track="footer_banner" className="bg-amber-700 py-7 sm:py-10 px-4 sm:px-6 text-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-3.5 py-1 rounded-full text-white text-xs font-bold uppercase tracking-wider mb-2">
              <HeartHandshake className="w-4 h-4" />
              <span>Doorstep Appliance Repair in Bangalore</span>
            </div>
            <h3 className="text-xl sm:text-3xl font-extrabold text-white">Doorstep Appliance Repair, Right at Your Home</h3>
            <p className="text-white mt-1 text-sm sm:text-base">₹199 inspection charge • Estimate given before any work • 365 days warranty after repair.</p>
          </div>

          {/* Desktop only: phones and tablets have the sticky Call/WhatsApp bottom bar */}
          <div className="hidden lg:flex flex-row w-auto gap-3">
            <a
              href="tel:+919916207964"
              className="bg-stone-900 hover:bg-stone-800 text-white font-extrabold px-4 sm:px-6 py-3.5 rounded-full flex items-center justify-center gap-2 shadow transition-colors text-sm sm:text-base"
            >
              <Phone className="w-5 h-5 text-sky-300 fill-sky-300" />
              <span className="sm:hidden">Call</span>
              <span className="hidden sm:inline">Call +91 99162 07964</span>
            </a>
            <a
              href="https://wa.me/919916207964?text=Hi%20Smart%20Touch%20Appliances,%20I%20need%20assistance"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-4 sm:px-6 py-3.5 rounded-full flex items-center justify-center gap-2 shadow transition-colors text-sm sm:text-base"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto py-8 md:py-12 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 md:gap-8">
        {/* Brand Summary */}
        <div className="lg:col-span-2 space-y-4 pb-6 md:pb-0 border-b border-stone-200 md:border-0">
          <div className="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="Smart Touch Appliances logo"
              width="44"
              height="44"
              className="w-11 h-11 shrink-0"
            />
            <div>
              <span className="block text-2xl font-black text-stone-900 leading-none">
                SMART<span className="text-sky-700">TOUCH</span>
              </span>
              <span className="block text-xs tracking-wide uppercase font-extrabold text-amber-700 leading-none mt-0">
                Appliance Repair & Service
              </span>
            </div>
          </div>
          <p className="text-stone-700 text-sm leading-relaxed">
            Smart Touch Appliances (`www.smarttouchappliances.com`) provides doorstep home appliance repair across Bangalore for washing machines, fridges and ACs with a ₹199 inspection charge, an estimate before any work, and 365 days warranty after repair.
          </p>

          <div className="space-y-2 pt-2 text-xs">
            <div className="flex items-center gap-2 text-stone-700">
              <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Service-area business: our technicians come to your home across Bengaluru, Karnataka. No walk-in shop.</span>
            </div>
            <div className="flex items-center gap-2 text-stone-700">
              <Phone className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Direct Hotline: <strong className="text-amber-700">+91 99162 07964</strong></span>
            </div>
            <div className="flex items-center gap-2 text-stone-700">
              <Mail className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Email: <a href="mailto:smarttouchappliance@gmail.com" className="font-bold text-amber-700 hover:underline">smarttouchappliance@gmail.com</a></span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <FooterSection title="Quick Navigation">
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-amber-700" />
                <span>Home Page</span>
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-amber-700" />
                <span>Appliance Repairs</span>
              </Link>
            </li>
            <li>
              <Link href="/coverage" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-amber-700" />
                <span>Areas We Serve</span>
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-amber-700" />
                <span>About Our Team</span>
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-amber-700 transition-colors flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-amber-700" />
                <span>Book Appointment</span>
              </Link>
            </li>
          </ul>
        </FooterSection>

        {/* Repair Services */}
        <FooterSection title="Repairs Covered">
          <ul className="space-y-2.5 text-sm">
            <li className="hover:text-amber-700 transition-colors">Washing Machine Repair</li>
            <li className="hover:text-amber-700 transition-colors">Front Load & Top Load Service</li>
            <li className="hover:text-amber-700 transition-colors">Single & Double Door Fridge Repair</li>
            <li className="hover:text-amber-700 transition-colors">Side-by-Side Refrigerator Fix</li>
            <li className="hover:text-amber-700 transition-colors">Split & Window AC Servicing</li>
            <li className="hover:text-amber-700 transition-colors">AC Gas Refill & Jet Cleaning</li>
            <li className="hover:text-amber-700 transition-colors">Water Purifier & Dishwasher</li>
          </ul>
        </FooterSection>

        {/* Popular Service Areas */}
        <FooterSection title="Top Service Zones">
          <div className="flex flex-wrap gap-1.5 text-xs">
            {popularAreas.map((area) => (
              <Link
                key={area}
                href="/coverage"
                className="bg-white hover:bg-amber-50 border border-stone-200 hover:border-amber-300 px-2 py-1 rounded text-stone-700 hover:text-amber-800 transition-all shadow-xs"
              >
                {area}
              </Link>
            ))}
          </div>
          <p className="text-[11px] text-stone-600 mt-3">and other areas across Bangalore.</p>
        </FooterSection>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-stone-200 bg-stone-200/60 py-6 px-4 text-center text-xs text-stone-700">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© {new Date().getFullYear()} Smart Touch Appliances (www.smarttouchappliances.com). All rights reserved.</p>
          <nav aria-label="Policies" className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link href="/privacy-policy" className="hover:text-amber-700 underline-offset-2 hover:underline">Privacy Policy</Link>
            <Link href="/about/pricing-policy" className="hover:text-amber-700 underline-offset-2 hover:underline">Pricing &amp; Warranty Policy</Link>
          </nav>
        </div>
        <p className="max-w-7xl mx-auto mt-3 text-[11px] text-stone-600">
          Smart Touch Appliances is an independent company and is not affiliated with, or authorised by, any appliance manufacturer. Brand names are trademarks of their respective owners.
        </p>
      </div>
    </footer>
  );
}
