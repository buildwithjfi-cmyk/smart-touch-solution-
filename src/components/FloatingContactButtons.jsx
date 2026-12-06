"use client";

import { Phone } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

const PHONE_HREF = 'tel:+919916207964';
const WHATSAPP_URL =
  'https://wa.me/919916207964?text=' +
  encodeURIComponent('Hi Smart Touch Appliances, I would like to book a doorstep repair visit.\nAppliance: \nProblem: \nArea: ');

// Floating contact buttons in the bottom-right corner.
// Phones and tablets: a round WhatsApp button with a red call pill under it that shows the
// number, so visitors know exactly who they are calling before they tap.
// Desktop (lg+): two round buttons; hovering the call button shows the number.
export default function FloatingContactButtons() {
  return (
    <>
      {/* Phones and tablets */}
      <div
        data-track="floating_button_mobile"
        className="lg:hidden fixed right-3 z-40 flex flex-col items-end gap-2.5"
        style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp to book a doorstep repair"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] active:bg-[#1ebe5b] text-white shadow-lg shadow-emerald-900/25 active:scale-95 transition-transform"
        >
          <WhatsAppIcon className="w-8 h-8" />
        </a>
        <a
          href={PHONE_HREF}
          aria-label="Call +91 99162 07964"
          className="relative flex items-center gap-2 h-12 pl-3.5 pr-4 rounded-full bg-sky-700 active:bg-sky-800 text-white border-2 border-white shadow-lg shadow-sky-900/25 active:scale-95 transition-transform"
        >
          <span className="absolute inset-0 rounded-full bg-sky-500 animate-soft-ripple pointer-events-none" aria-hidden="true"></span>
          <Phone className="relative w-5 h-5 fill-white shrink-0" />
          <span className="relative text-[15px] font-extrabold tracking-tight whitespace-nowrap">99162 07964</span>
        </a>
      </div>

      {/* Desktop */}
      <div
        data-track="floating_button"
        className="hidden lg:flex fixed right-5 bottom-5 z-50 flex-col items-end gap-3"
      >
        {/* Call Button */}
        <a
          href={PHONE_HREF}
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
