"use client";

import { Phone } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

const WHATSAPP_URL =
  'https://wa.me/919916207964?text=' +
  encodeURIComponent('Hi Smart Touch Appliances, I would like to book a doorstep repair visit.\nAppliance: \nProblem: \nArea: ');

// Phones and tablets: a sticky bottom bar with Call and WhatsApp, always in thumb reach
// and never covering page content (LayoutContent adds a spacer of the same height).
// Desktop (lg+): the round floating buttons in the corner.
export default function FloatingContactButtons() {
  return (
    <>
      <div
        data-track="mobile_action_bar"
        className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-stone-200 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="max-w-xl mx-auto grid grid-cols-2 gap-2 px-3 py-2">
          <a
            href="tel:+919916207964"
            aria-label="Call +91 99162 07964"
            className="btn-blue-primary h-12 text-[15px] font-extrabold flex items-center justify-center gap-2"
          >
            <Phone className="w-5 h-5 fill-white" />
            <span>Call now</span>
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp to book a doorstep repair"
            className="h-12 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-[15px] font-extrabold flex items-center justify-center gap-2 transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      <div
        data-track="floating_button"
        className="hidden lg:flex fixed right-5 bottom-5 z-50 flex-col items-end gap-3"
      >
        {/* Call Button */}
        <a
          href="tel:+919916207964"
          aria-label="Call +91 99162 07964"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-sky-700 hover:bg-sky-800 text-white border-2 border-white shadow-xl shadow-sky-900/20 hover:scale-105 transition-transform duration-200"
        >
          <span className="absolute inset-0 rounded-full bg-sky-500 animate-soft-ripple pointer-events-none" aria-hidden="true"></span>
          <Phone className="relative w-7 h-7 fill-white" />
          <span className="absolute right-16 bg-stone-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none">
            Call +91 99162 07964
          </span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp to book a doorstep repair"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white shadow-xl shadow-emerald-900/20 hover:scale-105 transition-transform duration-200"
        >
          <WhatsAppIcon className="w-8 h-8" />
        </a>
      </div>
    </>
  );
}
