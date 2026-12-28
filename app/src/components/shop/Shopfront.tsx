import type { Shop, Slot } from "@/content/shops";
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
  /** Start with the shutter down and roll it up. */
  shutter?: boolean;
  /** Said to screen readers in place of the drawing. */
  label: string;
};

const none: ReadonlySet<never> = new Set<never>();

/**
 * A high-street shop whose window is its website. Change the website and the door sign,
 * the poster and the board outside change with it. Purely a picture: the controls that
 * drive it sit outside, and screen readers get `label`.
 */
const Shopfront = ({ shop, paint, name, changed = none, faults = none, shutter, label }: Props) => {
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
    <div className="shop" data-paint={paint} data-tired={tired || undefined} role="img" aria-label={label}>
      <div className="shop-in" aria-hidden="true">
        <div className="shop-roof">
          <i /><i /><i />
        </div>
        <div className="shop-sign">
          <SignText>{sign}</SignText>
        </div>
        <div className="shop-awning" />

        <div className="shop-front">
          <div className="shop-window">
            <div className="site" data-cramped={faults.has("phone") || undefined}>
              <div className="site-bar">
                <b>{sign}</b>
                <span>Menu</span>
              </div>
              <p className="site-title">{shop.title}</p>
              <p className="site-hours" key={hours} data-bad={faults.has("hours") || undefined}>
                <em className={fresh("hours")}>{hours}</em>
              </p>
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
              <p className="site-news" key={news}>
                <em className={fresh("news")}>{news}</em>
              </p>
              <span className="site-button" data-bad={faults.has("form") || undefined}>
                {faults.has("form") ? "Error: not sent" : shop.button}
              </span>
            </div>
          </div>

          <div className="shop-door">
            <div className="shop-glass">
              <div className="shop-hanger" key={door}>
                <span>{door}</span>
              </div>
              {changed.has("news") && <div className="shop-poster">{shop.news[1]}</div>}
            </div>
            <i className="shop-handle" />
          </div>

          {shutter && (
            <div className="shop-shutter">
              <span>Back in 5 mins</span>
            </div>
          )}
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
