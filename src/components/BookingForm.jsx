"use client";

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

// No server: the form builds a WhatsApp message and opens it, so the booking lands in
// our normal WhatsApp chats. Nothing is stored on the website (see the privacy policy).

const inputClass = 'w-full px-4 py-3 rounded-xl border border-stone-300 text-base sm:text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white';

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', locality: '', appliance: 'Washing Machine', issue: '' });
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const whatsappUrl = () => {
    const lines = [
      'Hi Smart Touch Appliances, I would like to book a doorstep repair.',
      '',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Area: ${form.locality.trim()}`,
      `Appliance: ${form.appliance}`,
    ];
    if (form.issue.trim()) lines.push(`Problem: ${form.issue.trim()}`);
    return `https://wa.me/919916207964?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'whatsapp_click', {
        link_location: 'contact_form',
        link_text: 'Send booking on WhatsApp',
        page_path: window.location.pathname,
        transport_type: 'beacon',
      });
    }
    window.open(whatsappUrl(), '_blank', 'noopener');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-2xl text-center space-y-2">
        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" aria-hidden="true" />
        <h3 className="text-lg font-bold text-emerald-900">Almost done: press send in WhatsApp</h3>
        <p className="text-emerald-800 text-sm">Your booking message is ready in WhatsApp. Once you send it, we will call you at <strong>{form.phone}</strong> to fix a visit time.</p>
        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-2">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold px-6 py-3 rounded-full text-sm flex items-center justify-center gap-2 transition-colors">
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp didn&apos;t open? Tap here</span>
          </a>
          <button type="button" onClick={() => setSubmitted(false)} className="px-6 py-3 rounded-full text-sm font-bold text-stone-700 border border-stone-300 hover:bg-white transition-colors">
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-name" className="block text-xs font-bold text-stone-700 mb-1">Your name *</label>
          <input type="text" required id="cf-name" autoComplete="name" value={form.name} onChange={set('name')} placeholder="e.g. Rahul Sharma" className={inputClass} />
        </div>
        <div>
          <label htmlFor="cf-phone" className="block text-xs font-bold text-stone-700 mb-1">Phone number *</label>
          <input type="tel" required id="cf-phone" autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" className={inputClass} />
        </div>
        <div>
          <label htmlFor="cf-locality" className="block text-xs font-bold text-stone-700 mb-1">Your area in Bengaluru *</label>
          <input type="text" required id="cf-locality" value={form.locality} onChange={set('locality')} placeholder="e.g. Indiranagar, HSR, Whitefield" className={inputClass} />
        </div>
        <div>
          <label htmlFor="cf-appliance" className="block text-xs font-bold text-stone-700 mb-1">Appliance *</label>
          <select id="cf-appliance" value={form.appliance} onChange={set('appliance')} className={inputClass}>
            <option>Washing Machine</option>
            <option>Refrigerator / Fridge</option>
            <option>Air Conditioner (AC)</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="cf-issue" className="block text-xs font-bold text-stone-700 mb-1">What is the problem? (optional)</label>
        <textarea rows="3" id="cf-issue" value={form.issue} onChange={set('issue')} placeholder="e.g. Not spinning, not cooling, water leaking..." className={inputClass} />
      </div>
      <button type="submit" className="w-full bg-emerald-700 hover:bg-emerald-800 text-white rounded-full py-3.5 text-sm font-extrabold flex items-center justify-center gap-2 transition-colors">
        <WhatsAppIcon className="w-4 h-4" />
        <span>Send booking on WhatsApp</span>
      </button>
      <p className="text-xs text-stone-500 text-center">
        WhatsApp opens with your booking ready to send. Nothing is stored on this website.
      </p>
    </form>
  );
}
