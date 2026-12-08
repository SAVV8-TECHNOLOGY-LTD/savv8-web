import { useEffect, useState } from "react";

// The pub chalkboard: the page's signature. Lines rotate as if being updated.
const updates = [
  ["Quiz night", "Thursday 8pm"],
  ["Sunday roast", "served 12 till 5"],
  ["Six Nations", "every match, big screen"],
  ["Christmas menu", "now taking bookings"],
  ["Beer garden", "open from noon"],
] as const;

const SpecialsBoard = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => setOffset((o) => (o + 1) % updates.length), 3200);
    return () => window.clearInterval(id);
  }, []);

  const visible = [0, 1, 2].map((i) => updates[(offset + i) % updates.length]);

  return (
    <figure
      className="relative mx-auto w-full max-w-md rotate-[-1.5deg] rounded-[14px] border-[10px] border-[#6B4A2E] bg-board p-7 shadow-[0_24px_48px_-16px_rgba(4,4,5,0.45)] sm:p-9"
      aria-label="Example of a venue's what's on board, kept up to date by Savv8"
    >
      <p className="font-chalk text-2xl text-white/60">What's on</p>
      <ul className="mt-4 space-y-4" aria-live="polite">
        {visible.map(([title, detail], i) => (
          <li
            key={`${title}-${offset}`}
            className={`border-b border-dashed border-board-line pb-3 motion-safe:animate-fade-in ${
              i === 0 ? "" : "opacity-90"
            }`}
          >
            <span className="block font-chalk text-[2rem] leading-none text-white">{title}</span>
            <span className="mt-1 block font-chalk text-xl text-malachite">{detail}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/70">
        <span className="h-2 w-2 rounded-full bg-malachite" aria-hidden="true" />
        Website updated by Savv8 today
      </figcaption>
    </figure>
  );
};

export default SpecialsBoard;
