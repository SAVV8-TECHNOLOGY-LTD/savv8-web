import { useState } from "react";
import { Check, Wrench } from "lucide-react";
import { cafe } from "@/content/shops";
import { exampleCheck } from "@/content/site";
import Shopfront, { type Fault } from "./Shopfront";

const shop = { ...cafe, menuTitle: ["This week’s menu", ""] as [string, string] };

// Same order as exampleCheck.findings.
const order: Fault[] = ["hours", "menu", "form", "phone"];

/** A tired example shop and what a free check found. Fix all four and it gets a coat of paint. */
const FixShop = () => {
  const [faults, setFaults] = useState<ReadonlySet<Fault>>(new Set(order));
  const allFixed = faults.size === 0;

  const toggle = (f: Fault) =>
    setFaults((prev) => {
      const next = new Set(prev);
      if (!next.delete(f)) next.add(f);
      return next;
    });

  return (
    <div className="fix">
      <div>
        <h3 className="display-3 fix-title">
          What a check might find <span className="tag">Example</span>
        </h3>
        <ul className="fix-list">
          {exampleCheck.findings.map((f, i) => {
            const fixed = !faults.has(order[i]);
            return (
              <li key={f.area}>
                <button type="button" aria-pressed={fixed} onClick={() => toggle(order[i])}>
                  <span className="fix-area">{f.area}</span>
                  <span className="fix-note">{fixed ? f.fixed : f.found}</span>
                  <span className="fix-do">
                    {fixed ? <Check aria-hidden="true" /> : <Wrench aria-hidden="true" />}
                    {fixed ? "Fixed" : "Fix it"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className="btn btn-ink mt-6"
          onClick={() => setFaults(new Set(allFixed ? order : []))}
        >
          {allFixed ? "Show the old one again" : "Fix the lot"}
        </button>
        <p className="sr-only" role="status">
          {allFixed ? "All four fixed." : `${faults.size} of 4 still to fix.`}
        </p>
      </div>
      <Shopfront
        shop={shop}
        paint="cafe"
        faults={faults}
        label={
          allFixed
            ? "The same example shop, freshly painted, with a clear and correct website in its window."
            : "A drawing of a tired example shop with an old website in its window."
        }
      />
    </div>
  );
};

export default FixShop;
