import { CalendarDays, Clock, MapPin, UtensilsCrossed } from "lucide-react";
import pintFireside from "@/assets/photos/pint-fireside.webp";

/**
 * A phone showing the kind of site Savv8 builds. The venue is fictional and
 * labelled as such; it demonstrates the layout, it is not a client.
 */
const ExampleVenue = () => (
  <figure className="mx-auto w-full max-w-[320px]">
    <div className="rounded-[44px] bg-ink p-2.5 shadow-float">
      <div className="overflow-hidden rounded-[36px] bg-white">
        <div className="relative">
          <img
            src={pintFireside}
            alt=""
            width={900}
            height={600}
            loading="lazy"
            className="aspect-[5/4] w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-12 text-white">
            <p className="font-display text-2xl font-medium tracking-[-0.02em]">The Example Arms</p>
            <p className="text-xs text-white/80">Village pub and kitchen</p>
          </div>
        </div>
        <div className="space-y-3 p-4 text-[13px] text-ink">
          <p className="flex items-center gap-2 font-semibold">
            <Clock className="h-4 w-4 text-malachite-deep" aria-hidden="true" />
            Open today, 12 till 11
          </p>
          <div className="grid grid-cols-2 gap-2">
            <span className="rounded-full bg-malachite py-2.5 text-center font-semibold">Book a table</span>
            <span className="rounded-full bg-paper py-2.5 text-center font-semibold">See menus</span>
          </div>
          <div className="rounded-2xl bg-paper p-3">
            <p className="flex items-center gap-2 font-semibold">
              <CalendarDays className="h-4 w-4 text-malachite-deep" aria-hidden="true" />
              What's on
            </p>
            <ul className="mt-2 space-y-1.5 text-stone">
              <li className="flex justify-between"><span>Quiz night</span><span>Thu 8pm</span></li>
              <li className="flex justify-between"><span>Sunday roast</span><span>12 till 5</span></li>
            </ul>
          </div>
          <div className="flex justify-between gap-2 text-stone">
            <span className="flex items-center gap-1.5"><UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />Christmas menu</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />Find us</span>
          </div>
        </div>
      </div>
    </div>
    <figcaption className="mt-4 text-center text-sm text-stone">
      Example layout. The Example Arms is not a real venue.
    </figcaption>
  </figure>
);

export default ExampleVenue;
