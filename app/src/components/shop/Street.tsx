import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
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

/** One simple drawing per window, on a 48 x 48 grid. */
const drawings: Record<string, React.ReactNode> = {
  "pubs-bars-restaurants": (
    <>
      <path d="M13 16h18v24a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3z" fill="#ffc42e" />
      <path d="M11 17a6 6 0 0 1 5-9 7 7 0 0 1 13 1 5 5 0 0 1 4 8z" fill="#fff" />
      <path d="M31 21h4a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-4" fill="none" stroke="#fff" strokeWidth="3" />
    </>
  ),
  "cafes-takeaways": (
    <>
      <path d="M9 22h24v9a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 31z" fill="#040405" />
      <path d="M33 25h2a4 4 0 0 1 0 9h-3" fill="none" stroke="#040405" strokeWidth="3" />
      <path d="M16 17c-3-4 3-5 0-9M25 17c-3-4 3-5 0-9" fill="none" stroke="#040405" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
  "salons-beauty": (
    <>
      <path d="M31 6 18 32M17 6l13 26" stroke="#040405" strokeWidth="4" strokeLinecap="round" />
      <circle cx="14.500" cy="36" r="5.500" fill="none" stroke="#040405" strokeWidth="3.500" />
      <circle cx="33.500" cy="36" r="5.500" fill="none" stroke="#040405" strokeWidth="3.500" />
    </>
  ),
  "trades-home-services": (
    <>
      <path d="M6 13h25v9H6z" fill="#040405" />
      <path d="M31 15h7v5h-7z" fill="#040405" />
      <path d="M19 22v7h5v13" fill="none" stroke="#040405" strokeWidth="4" />
    </>
  ),
  "shops-retail": (
    <>
      <path d="M10 17h28l3 25H7z" fill="#fff" />
      <path d="M17 21v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#040405" strokeWidth="3" />
    </>
  ),
  other: (
    <path d="M24 5v38M5 24h38" stroke="#040405" strokeWidth="6" strokeLinecap="round" />
  ),
};

const Front = ({ slug, mini }: { slug: string; mini?: boolean }) => (
  <span className="mini" data-paint={slug} aria-hidden="true">
    <span className="mini-roof" />
    <span className="mini-sign">
      <SignText>{signs[slug]}</SignText>
    </span>
    <span className="mini-awning" />
    <span className="mini-front">
      <span className="mini-window">
        {!mini && <svg viewBox="0 0 48 48">{drawings[slug]}</svg>}
      </span>
      <span className="mini-door" />
    </span>
  </span>
);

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
