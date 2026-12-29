import type { Shop, Slot } from "@/content/shops";
import cafeOwner from "@/assets/photos/cafe-owner.webp";
import pintFireside from "@/assets/photos/pint-fireside.webp";
import SignText from "./SignText";

/** What can be wrong with an old website. Matches the findings in exampleCheck. */
export type Fault = "hours" | "menu" | "form" | "phone";

type Props = {
  shop: Shop;
  paint: "cafe" | "pub";
  /** The name on the sign, if the visitor has typed their own. */
  name?: string;
  changed?: ReadonlySet<Slot>;
  faults?: ReadonlySet<Fault>;
  /** Start with the lights off and the door sign on "Closed", then open up. */
  opens?: boolean;
  /** Said to screen readers in place of the drawing. */
  label: string;
};

/** The picture on each example website. */
const photos = { cafe: cafeOwner, pub: pintFireside };

const none: ReadonlySet<never> = new Set<never>();

/**
 * A high-street shop whose window is its website. Change the website and the door sign,
 * the poster and the board outside change with it. Purely a picture: the controls that
 * drive it sit outside, and screen readers get `label`.
 */
const Shopfront = ({ shop, paint, name, changed = none, faults = none, opens, label }: Props) => {
  const at = (slot: Slot) => (changed.has(slot) ? 1 : 0);
  const sign = name?.trim() || shop.name;
  const tired = faults.size > 0;

  // Each part is keyed on its text, so a change plays its "just updated" flash.
  const hours = faults.has("hours") ? "Closed Mondays" : shop.hours[at("hours")];
  const door = shop.sign[at("hours")];
  const news = shop.news[at("news")];
  const items = shop.items[at("menu")];
  const fresh = (slot: Slot) => (changed.has(slot) ? "fresh" : undefined);

  return (
    <div className="shop" data-paint={paint} data-tired={tired || undefined} data-opens={opens || undefined} role="img" aria-label={label}>
      <div className="shop-in" aria-hidden="true">
        <div className="shop-up">
          <i className="sash" /><i className="sash" /><i className="sash" />
        </div>
        <div className="shop-cornice" />
        <div className="shop-sign">
          <SignText>{sign}</SignText>
        </div>

        <div className="shop-front">
          <i className="pilaster" />
          <div className="shop-bay">
            <div className="shop-window">
              <div className="site" data-cramped={faults.has("phone") || undefined}>
                <div className="site-bar">
                  <b>{sign}</b>
                  <span>Menu</span>
                </div>
                <div className="site-top">
                  <div>
                    <p className="site-title">{shop.title}</p>
                    <p className="site-hours" key={hours} data-bad={faults.has("hours") || undefined}>
                      <em className={fresh("hours")}>{hours}</em>
                    </p>
                  </div>
                  <img src={photos[paint]} alt="" />
                </div>
                <div className="site-menu" key={String(at("menu")) + faults.has("menu")} data-bad={faults.has("menu") || undefined}>
                  <p>
                    <em className={fresh("menu")}>{faults.has("menu") ? "Last year’s menu" : shop.menuTitle[at("menu")]}</em>
                  </p>
                  <ul>
                    {items.map((i) => (
                      <li key={i.name}>
                        <span>{i.name}</span>
                        <span>{i.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="site-foot">
                  <p className="site-news" key={news}>
                    <em className={fresh("news")}>{news}</em>
                  </p>
                  <span className="site-button" data-bad={faults.has("form") || undefined}>
                    {faults.has("form") ? "Error: not sent" : shop.button}
                  </span>
                </div>
              </div>
            </div>
            <div className="shop-stall">
              <i /><i /><i />
            </div>
          </div>
          <i className="pilaster" />
          <div className="shop-entry">
            <div className="shop-fanlight">8</div>
            <div className="shop-door">
              <div className="shop-glass">
                <div className="shop-hanger" key={door} data-turns={(opens && !changed.has("hours")) || undefined}>
                  <span>{door}</span>
                </div>
                {changed.has("news") && <div className="shop-poster">{shop.news[1]}</div>}
              </div>
              <i className="shop-panel" />
              <i className="shop-knob" />
            </div>
          </div>
          <i className="pilaster" />
        </div>

        <div className="shop-step" />
        <div className="shop-board" key={shop.board[at("menu")]}>
          <span>{shop.board[at("menu")]}</span>
        </div>
      </div>
    </div>
  );
};

export default Shopfront;
