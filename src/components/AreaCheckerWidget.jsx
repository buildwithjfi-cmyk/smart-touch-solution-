"use client";

import { useState } from 'react';
import { Search, MapPin, CheckCircle2, HelpCircle, ArrowRight, Phone } from 'lucide-react';
import { findLocality, popularAreas } from '@/lib/areas';

// Checks a typed locality against the areas we really serve (src/lib/areas.js).
// It must only say "covered" for listed localities. Anything else gets an honest
// "not on our list, ask us" answer: never show a yes for a place we don't serve.

const PHONE = '+919916207964';

function waLink(text) {
  return `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(text)}`;
}

export default function AreaCheckerWidget() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);

  const check = (text) => {
    const typed = text.trim();
    if (!typed) return;
    const match = findLocality(typed);
    setResult(match ? { covered: true, name: match.name, zone: match.zone } : { covered: false, name: typed });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    check(query);
  };

  return (
    <div className="w-full max-w-4xl mx-auto glass-card rounded-2xl p-6 sm:p-8 border border-stone-200 relative overflow-hidden shadow-sm bg-white">
      <div className="text-center space-y-3 mb-6 relative z-10">
        <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 px-3.5 py-1 rounded-full text-amber-800 text-xs font-bold uppercase tracking-wider">
          <MapPin className="w-4 h-4 text-amber-700" />
          <span>Doorstep Service Across Bangalore</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
          Check If We Cover Your Area
        </h3>
        <p className="text-stone-700 text-sm max-w-xl mx-auto">
          Type your locality in Bengaluru to see if it is on our list of service areas.
        </p>
      </div>

      {/* Search Input Form */}
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-3 relative z-10">
        <div className="relative w-full">
          <label htmlFor="area-check" className="sr-only">Your locality in Bengaluru</label>
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-700" aria-hidden="true" />
          <input
            id="area-check"
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setResult(null); }}
            placeholder="Enter your area (e.g., Indiranagar, Whitefield, HSR Layout...)"
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 placeholder-stone-500 focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20 transition-all font-medium text-base sm:text-sm"
          />
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto btn-warm-primary px-8 py-4 flex items-center justify-center gap-2 font-bold whitespace-nowrap text-sm"
        >
          <Search className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
          <span>Check Coverage</span>
        </button>
      </form>

      {/* Quick Location Chips */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 relative z-10">
        <span className="text-xs font-semibold text-stone-600 mr-1">Popular:</span>
        {popularAreas.map((area) => (
          <button
            key={area}
            type="button"
            onClick={() => { setQuery(area); check(area); }}
            className="text-xs bg-stone-100 hover:bg-amber-100 text-stone-700 hover:text-amber-800 border border-stone-200 hover:border-amber-300 px-3 py-1 rounded-full transition-all"
          >
            {area}
          </button>
        ))}
      </div>

      {/* Result */}
      <div aria-live="polite">
        {result && result.covered && (
          <div className="mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-300 relative z-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" aria-hidden="true" />
                <div>
                  <h4 className="text-lg font-bold text-stone-900">
                    Yes, we cover {result.name}
                  </h4>
                  <p className="text-sm text-stone-700 mt-0.5">
                    {result.name} is in our {result.zone.title} service area. Call or WhatsApp to book a visit. Inspection ₹199.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <a href={`tel:${PHONE}`} className="btn-warm-primary text-xs px-5 py-3 flex-1 md:flex-initial flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4 fill-white" aria-hidden="true" />
                  <span>Call +91 99162 07964</span>
                </a>
                <a
                  href={waLink(`Hi Smart Touch Appliances, I need a technician in ${result.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-5 py-3 rounded-full flex-1 md:flex-initial flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Book Technician</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}

        {result && !result.covered && (
          <div className="mt-6 p-5 rounded-xl bg-stone-50 border border-stone-300 relative z-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-8 h-8 text-stone-500 shrink-0" aria-hidden="true" />
                <div>
                  <h4 className="text-lg font-bold text-stone-900">
                    &ldquo;{result.name}&rdquo; is not on our list of areas
                  </h4>
                  <p className="text-sm text-stone-700 mt-0.5">
                    We serve Bengaluru only. If you are in Bengaluru, message us your area and we will tell you if a technician can reach you.
                  </p>
                </div>
              </div>
              <a
                href={waLink(`Hi Smart Touch Appliances, do you cover ${result.name}?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-5 py-3 rounded-full w-full md:w-auto flex items-center justify-center gap-2 transition-colors"
              >
                <span>Ask on WhatsApp</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
