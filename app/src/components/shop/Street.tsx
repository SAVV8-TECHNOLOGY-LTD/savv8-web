import { Link } from "react-router-dom";
import { ArrowRight, Beer, Coffee, PaintRoller, Scissors, ShoppingBag, Store, type LucideIcon } from "lucide-react";
import { sectors } from "@/content/site";
import SignText from "./SignText";

// Short names for the signs; the full name is written underneath.
const signs: Record<string, string> = {
  "pubs-bars-restaurants": "Pubs",
  "cafes-takeaways": "Cafés",
  "salons-beauty": "Salons",
  "trades-home-services": "Trades",
  "shops-retail": "Shops",
  other: "Yours",
};

const things: Record<string, LucideIcon> = {
  "pubs-bars-restaurants": Beer,
  "cafes-takeaways": Coffee,
  "salons-beauty": Scissors,
  "trades-home-services": PaintRoller,
  "shops-retail": ShoppingBag,
  other: Store,
};

const Front = ({ slug, mini }: { slug: string; mini?: boolean }) => {
  const Thing = things[slug];
  return (
    <span className="mini" data-paint={slug} aria-hidden="true">
      <span className="mini-up">
        <i className="sash" /><i className="sash" />
      </span>
      <span className="mini-cornice" />
      <span className="mini-sign">
        <SignText>{signs[slug]}</SignText>
      </span>
      <span className="mini-front">
        <span className="mini-window">{!mini && <Thing strokeWidth={1.1} />}</span>
        <span className="mini-door" />
      </span>
    </span>
  );
};

/** The street: one shop per type of business. Pubs open their own page, the rest go to the form. */
export const Street = () => (
  <ul className="street">
    {sectors.map((s) => (
      <li key={s.slug}>
        <Link
          to={s.href ?? { search: `?type=${s.slug}`, hash: "#contact" }}
          replace={!s.href}
          preventScrollReset={!s.href}
          className="street-shop"
        >
          <Front slug={s.slug} />
          <span className="street-text">
            <span className="street-name">{s.name}</span>
            <span className="street-blurb">{s.blurb}</span>
            <span className="street-go">
              {s.href ? "See prices" : "Book a free check"}
              <ArrowRight aria-hidden="true" />
            </span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

/** The same street after dark, along the top of the footer. */
export const NightStreet = () => (
  <div className="night" aria-hidden="true">
    {[...sectors, ...sectors].map((s, i) => (
      <Front key={i} slug={s.slug} mini />
    ))}
  </div>
);
