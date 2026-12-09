import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import BookingForm from '@/components/BookingForm';
import Faq from '@/components/Faq';
import SectionHeading from '@/components/SectionHeading';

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
    <div className="pb-12 sm:pb-16 bg-white text-stone-900">
      {/* 1. Page header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8 sm:pb-10 space-y-4">
        <span className="block text-xs font-bold text-sky-700 uppercase tracking-wider">Contact us</span>
        <h1 className="max-w-3xl text-3xl sm:text-5xl font-black text-stone-900 tracking-tight leading-tight">
          Book a doorstep repair
        </h1>
        <p className="max-w-3xl text-stone-700 text-base sm:text-lg leading-relaxed">
          Call, WhatsApp or email us, or send a booking with the form below. A technician visits your home, inspects the appliance for ₹199 and gives you an estimate before any work.
        </p>
      </header>

      {/* 2. Ways to reach us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16 space-y-6">
        <SectionHeading eyebrow="Get in touch" title="Ways to reach us" />
        <div data-track="contact_channels" className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl">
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
              <span className="block font-bold text-stone-900">Across Bengaluru</span>
              <span className="block text-sm text-stone-600 mt-0.5">
                We have no walk-in shop and do every repair at your home.{' '}
                <Link href="/coverage" className="font-bold text-sky-700 hover:underline">Check your area</Link>
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* 3. Booking form (/contact/book-technician redirects to #book) */}
      <section id="book" className="scroll-mt-24 bg-stone-50 border-y border-stone-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <SectionHeading
            eyebrow="Book online"
            title="Book a visit"
            intro="Fill in your details and send them to us on WhatsApp. We will call you to fix a time."
          />
          <div className="max-w-3xl rounded-2xl sm:rounded-3xl border border-stone-200 bg-white p-5 sm:p-8">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* 4. FAQ (/contact/faq redirects to #faq) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
        <Faq title="Before you book" align="left" />
      </section>
    </div>
  );
}
