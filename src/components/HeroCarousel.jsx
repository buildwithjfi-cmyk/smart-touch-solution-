"use client";

import { useCallback, useEffect, useRef, useState } from 'react';

// Hero photo carousel, mobile first. The headline stays put; only the photos change.
//
// Each slide has two files:
//  - mobile: a square/portrait crop for phones, framed so the person's face sits in the
//    top half and the headline (overlaid on the bottom) never covers it
//  - wide:   the full photo for tablets (sm, 2:1) and desktop (lg, fills the hero card)
// <picture> means each device downloads only the file it shows.
//
// Phones and tablets: swipe left/right to change photo. Everyone: dots, autoplay every 5s.
// Autoplay pauses while the pointer is over the hero, stops for good once the visitor taps a
// dot or swipes, and never runs for visitors who ask for reduced motion.
const SLIDES = [
  {
    mobile: { src: '/hero-cover-mobile.webp?v=2', width: 720, height: 498 }, // oven to the man's left shoulder,
    wide: { src: '/hero-cover.webp?v=2', width: 1774, height: 887 },
    alt: 'Smiling technician giving a thumbs up beside a refrigerator, washing machine, oven and AC',
    position: 'object-center sm:object-[50%_25%] lg:object-[100%_35%]',
    // Appliances sit behind the desktop text column in this photo, so lighten the left side.
    desktopVeil: true,
  },
];

const AUTOPLAY_MS = 5000;
const SWIPE_PX = 40;

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false); // visitor took control
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef(null);
  const count = SLIDES.length;

  const go = useCallback((i) => setActive(((i % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Autoplay
  useEffect(() => {
    if (count < 2 || hovered || stopped || reducedMotion) return;
    const t = setInterval(() => setActive((a) => (a + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [count, hovered, stopped, reducedMotion]);

  // Swipe and hover are read from the whole hero card (the headline sits on top of the photo),
  // so listen on the parent element rather than on the photo itself.
  useEffect(() => {
    const hero = rootRef.current && rootRef.current.parentElement;
    if (!hero) return;
    let x0 = null;
    let y0 = null;
    const onStart = (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; };
    const onEnd = (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
        setStopped(true);
        setActive((a) => (((a + (dx < 0 ? 1 : -1)) % count) + count) % count);
      }
    };
    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);
    hero.addEventListener('touchstart', onStart, { passive: true });
    hero.addEventListener('touchend', onEnd, { passive: true });
    hero.addEventListener('mouseenter', onEnter);
    hero.addEventListener('mouseleave', onLeave);
    return () => {
      hero.removeEventListener('touchstart', onStart);
      hero.removeEventListener('touchend', onEnd);
      hero.removeEventListener('mouseenter', onEnter);
      hero.removeEventListener('mouseleave', onLeave);
    };
  }, [count]);

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of our technicians at work"
      className="relative col-start-1 row-start-1 w-full aspect-[720/498] sm:aspect-[2/1] lg:aspect-auto lg:max-h-none lg:absolute lg:inset-0 bg-stone-200 overflow-hidden"
    >
      {SLIDES.map((slide, i) => (
        <div
          key={slide.wide.src}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${count}`}
          aria-hidden={i !== active}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === active ? 'opacity-100' : 'opacity-0'}`}
        >
          <picture>
            <source media="(min-width: 640px)" srcSet={slide.wide.src} width={slide.wide.width} height={slide.wide.height} />
            <img
              src={slide.mobile.src}
              width={slide.mobile.width}
              height={slide.mobile.height}
              alt={slide.alt}
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover ${slide.position}`}
            />
          </picture>
          {slide.desktopVeil && (
            <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-stone-100 from-0% via-stone-100/90 via-45% to-transparent to-72%" aria-hidden="true" />
          )}
        </div>
      ))}

      {count > 1 && (
        <div className="absolute z-20 bottom-2 sm:bottom-3 lg:bottom-5 inset-x-0 flex justify-center gap-1">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.wide.src}
              type="button"
              onClick={() => { setStopped(true); go(i); }}
              aria-label={`Show photo ${i + 1} of ${count}`}
              aria-current={i === active}
              className="h-6 px-1 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:focus-visible:ring-sky-600 rounded-full"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-6 bg-white lg:bg-sky-700' : 'w-1.5 bg-white/60 lg:bg-stone-900/25'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
