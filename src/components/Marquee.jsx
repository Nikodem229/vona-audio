import { MARQUEE_ITEMS } from '../data/product';

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-zinc-800 bg-zinc-950 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-zinc-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-zinc-950 to-transparent" />

      <div className="flex w-max animate-marquee">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-8 px-8 text-[11px] font-medium uppercase tracking-[0.35em] text-zinc-600"
          >
            {item}
            <span className="h-1 w-1 rounded-full bg-zinc-700" />
          </span>
        ))}
      </div>
    </div>
  );
}
