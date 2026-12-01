// Hero photo, mobile first.
// Phones: a portrait crop (/hero-mobile.webp, 640x800, ~45 KB); the headline sits on its lower part.
// Tablets (sm): the wide photo (/hero.webp) at 16:9, headline over the plain wall on the left.
// Desktop (lg+): the wide photo fills the hero behind the text, anchored right so the
// technician stays visible beside the text panel.
// Below lg it shares grid cell 1/1 with the headline (see the hero in src/app/page.jsx).
// <picture> means each device downloads only the one file it shows, and the image is
// visible straight from the HTML (no wait for JavaScript).
export default function HeroImage({
  alt = 'Technician repairing a front-load washing machine in a home',
}) {
  return (
    <div className="relative col-start-1 row-start-1 w-full aspect-square max-h-[70svh] sm:aspect-[2/1] lg:aspect-auto lg:max-h-none lg:absolute lg:inset-0 z-0 bg-stone-200">
      <picture>
        <source media="(min-width: 640px)" srcSet="/hero.webp" width="1672" height="941" />
        <img
          src="/hero-mobile.webp"
          width="640"
          height="800"
          alt={alt}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[50%_0%] sm:object-[50%_30%] lg:object-[100%_75%]"
        />
      </picture>
    </div>
  );
}
