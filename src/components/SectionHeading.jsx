// Small label, section title and optional intro. Used by the About and Contact pages so every
// section starts the same way.
export default function SectionHeading({ eyebrow, title, intro, as: Tag = 'h2' }) {
  return (
    <div className="space-y-2 max-w-3xl">
      {eyebrow && <span className="block text-xs font-bold text-sky-700 uppercase tracking-wider">{eyebrow}</span>}
      <Tag className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">{title}</Tag>
      {intro && <p className="text-stone-700 leading-relaxed">{intro}</p>}
    </div>
  );
}
