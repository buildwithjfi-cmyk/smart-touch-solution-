import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import BookingForm from '@/components/BookingForm';
import Faq from '@/components/Faq';

// The one contact page: how to reach us, the booking form and the FAQ.
// /contact/book-technician and /contact/faq redirect here (next.config.js).
// Each contact detail appears once on this page; the footer repeats them site-wide.

export const metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact Us & Book a Repair | Smart Touch Appliances Bangalore',
  description: 'Call +91 99162 07964, WhatsApp or email us to book a doorstep washing machine, fridge or AC repair in Bangalore. ₹199 inspection and an estimate before any work.',
};

const PHONE = '+919916207964';
const PHONE_LABEL = '+91 99162 07964';
const EMAIL = 'smarttouchappliance@gmail.com';
const WHATSAPP = `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent('Hi Smart Touch Appliances, I want to book a technician')}`;

const channels = [
  {
    Icon: Phone,
    label: 'Call us',
    value: PHONE_LABEL,
    href: `tel:${PHONE}`,
    note: 'The quickest way to book a visit.',
  },
  {
    Icon: WhatsAppIcon,
    label: 'WhatsApp',
    value: 'Message us',
    href: WHATSAPP,
    external: true,
    note: 'Send the appliance, the problem and your area.',
  },
  {
    Icon: Mail,
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    note: 'For anything that is not urgent.',
  },
];

export default function ContactPage() {
  return (
    <div className="space-y-12 sm:space-y-16 pb-12 sm:pb-16 pt-4 sm:pt-8 bg-white text-stone-900">
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">Contact us</span>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 tracking-tight leading-tight">
            Book a doorstep repair
          </h1>
          <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
            Call, WhatsApp or email us, or send a booking with the form below. A technician visits your home, inspects the appliance for ₹199 and gives you an estimate before any work.
          </p>
        </div>
      </section>

      {/* Ways to reach us + booking form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div data-track="contact_channels" className="lg:col-span-5 space-y-3">
          {channels.map(({ Icon, label, value, href, external, note }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 hover:border-sky-300 hover:shadow-sm transition-all"
            >
              <span className="w-11 h-11 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-sky-700" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-wider text-stone-500">{label}</span>
                <span className="block font-bold text-stone-900 break-all group-hover:text-sky-700">{value}</span>
                <span className="block text-sm text-stone-600 mt-0.5">{note}</span>
              </span>
            </a>
          ))}
          <div className="flex items-start gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-5">
            <span className="w-11 h-11 rounded-full bg-white border border-stone-200 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-sky-700" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wider text-stone-500">Where we work</span>
              <span className="block font-bold text-stone-900">Doorstep service across Bengaluru</span>
              <span className="block text-sm text-stone-600 mt-0.5">
                No walk-in shop: every repair is done at your home.{' '}
                <Link href="/coverage" className="font-bold text-sky-700 hover:underline">Check your area</Link>
              </span>
            </span>
          </div>
        </div>

        <div id="book" className="scroll-mt-24 lg:col-span-7 rounded-2xl sm:rounded-3xl border border-stone-200 bg-white p-5 sm:p-8 space-y-5">
          <div>
            <h2 className="text-2xl font-bold text-stone-900">Book a visit</h2>
            <p className="text-sm text-stone-600">Fill in your details and we will call you to fix a time.</p>
          </div>
          <BookingForm />
        </div>
      </section>

      {/* FAQ (the old /contact/faq page) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <Faq title="Before you book" />
      </section>
    </div>
  );
}
