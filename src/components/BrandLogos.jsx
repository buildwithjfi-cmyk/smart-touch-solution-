// Names of the brands we repair, shown as a continuously scrolling ticker.
// Plain text only: do not add manufacturer logos or brand colours here. Logos read as an
// endorsement and can get Google Ads suspended for misrepresentation.
const brands = ['LG', 'Samsung', 'Bosch', 'IFB','Panasonic', 'Siemens', 'Hitachi', 'Toshiba', 'Daikin', 'Voltas'];

export default function BrandLogos() {
  return (
    <div className="space-y-3">
      <h2 className="text-center text-xs font-bold uppercase tracking-wider text-stone-600">Brands We Repair</h2>

      {/* Screen readers get one plain list; the animated copies are hidden from them */}
      <ul className="sr-only">
        {brands.map((brand) => <li key={brand}>{brand}</li>)}
      </ul>

      <div className="brand-ticker overflow-hidden no-scrollbar" aria-hidden="true">
        <ul className="brand-ticker-track flex w-max">
          {[0, 1].flatMap((copy) => brands.map((brand) => (
            <li
              key={`${copy}-${brand}`}
              className="shrink-0 mr-3 sm:mr-4 w-32 sm:w-40 h-14 sm:h-16 rounded-xl border border-stone-200 bg-white flex items-center justify-center px-4"
            >
              <span className="text-lg sm:text-xl font-bold tracking-tight text-stone-700">{brand}</span>
            </li>
          )))}
        </ul>
      </div>

      <p className="text-center text-[11px] text-stone-500">
        Brand names are trademarks of their respective owners and are used only to describe the appliances we repair. Smart Touch Appliances is an independent repair service, not affiliated with or authorised by any manufacturer.
      </p>
    </div>
  );
}
