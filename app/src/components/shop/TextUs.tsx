import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, Send } from "lucide-react";
import type { Shop, Slot } from "@/content/shops";
import Shopfront from "./Shopfront";

/**
 * Runs the example shop in a hero: a visitor can put their own name on the sign and
 * "text" a change. Everything happens in the page; nothing is sent or saved.
 */
export const useExampleShop = (shop: Shop) => {
  const [name, setName] = useState("");
  const [changed, setChanged] = useState<ReadonlySet<Slot>>(new Set());
  const [sending, setSending] = useState<Slot | null>(null);
  const [said, setSaid] = useState("");
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const send = (slot: Slot) => {
    if (sending || changed.has(slot)) return;
    setSending(slot);
    setSaid("Sent to Savv8…");
    timer.current = window.setTimeout(() => {
      setChanged((c) => new Set(c).add(slot));
      setSending(null);
      setSaid(shop.changes.find((c) => c.slot === slot)!.done);
    }, 900);
  };
  const reset = () => {
    setChanged(new Set());
    setSaid("Back to how it was.");
  };
  return { shop, name, setName, changed, sending, said, send, reset };
};

type Example = ReturnType<typeof useExampleShop>;

export const HeroShop = ({ example, paint }: { example: Example; paint: "cafe" | "pub" }) => (
  <Shopfront
    shop={example.shop}
    paint={paint}
    name={example.name}
    changed={example.changed}
    shutter
    label={`A drawing of an example shop called ${example.name.trim() || example.shop.name}. Its window is its website, with opening hours, a menu and a button.`}
  />
);

/** The road in front of the shop, where the controls are. */
export const TextUs = ({ example }: { example: Example }) => {
  const { shop, name, setName, changed, sending, said, send, reset } = example;
  return (
    <div className="road on-dark">
      <div className="wrap road-in">
        <div role="group" aria-labelledby="text-us">
          <p id="text-us" className="road-label">
            Text us a change
          </p>
          <ul className="texts">
            {shop.changes.map((c) => {
              const done = changed.has(c.slot);
              return (
                <li key={c.slot}>
                  <button
                    type="button"
                    className="text-bubble"
                    data-done={done || undefined}
                    aria-disabled={done || sending !== null}
                    onClick={() => send(c.slot)}
                  >
                    {c.text}
                    <span className="text-tick">
                      {done ? <Check aria-hidden="true" /> : <Send aria-hidden="true" />}
                      {done && <span className="sr-only">: done</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="road-foot">
            <p role="status">{said || "It’s an example, so nothing is really sent."}</p>
            {changed.size > 0 && (
              <button type="button" onClick={reset}>
                <RotateCcw aria-hidden="true" /> Start again
              </button>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="sign-name" className="road-label">
            Put your name on the sign
          </label>
          <input
            id="sign-name"
            className="road-input"
            type="text"
            maxLength={26}
            autoComplete="off"
            placeholder={shop.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};
