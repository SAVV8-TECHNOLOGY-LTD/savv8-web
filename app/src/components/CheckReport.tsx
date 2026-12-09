import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { exampleCheck } from "@/content/site";
import { prefersReducedMotion, useInViewOnce } from "@/hooks/useInViewOnce";

type Props = { className?: string; delay?: number };

/**
 * The home hero's proof: an example website check. Each finding starts as what we found
 * and turns, one by one, into what it looks like once Savv8 looks after the site.
 * Starts when the card is in view; with reduced motion it shows both states at once.
 * Always labelled "Example": it shows how a check reads, not a real customer's results.
 */
const CheckReport = ({ className, delay = 400 }: Props) => {
  const [ref, seen] = useInViewOnce<HTMLDivElement>(0.5);
  const [fixedCount, setFixedCount] = useState(0);
  const [still, setStill] = useState(false);
  const total = exampleCheck.findings.length;

  useEffect(() => {
    if (prefersReducedMotion()) {
      setStill(true);
      setFixedCount(total);
      return;
    }
    if (!seen) return;
    const timers = exampleCheck.findings.map((_, i) =>
      window.setTimeout(() => setFixedCount(i + 1), 1100 + i * 650),
    );
    return () => timers.forEach(clearTimeout);
  }, [seen, total]);

  const allFixed = fixedCount === total;

  return (
    <div
      ref={ref}
      className={cn("rise rounded-[24px] bg-white p-5 text-ink shadow-float sm:p-6", className)}
      style={{ ["--d" as string]: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-lg font-medium leading-tight tracking-[-0.01em]">Website check</p>
          <p className="mt-0.5 text-sm text-stone">{exampleCheck.business}</p>
        </div>
        <span className="rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-stone">Example</span>
      </div>

      <ul className="mt-4 divide-y divide-border border-y border-border">
        {exampleCheck.findings.map((f, i) => {
          const fixed = i < fixedCount;
          return (
            <li key={f.area} className="grid grid-cols-[1.75rem_1fr] gap-x-3 py-3.5">
              <span
                className={cn(
                  "mt-0.5 grid h-7 w-7 place-items-center rounded-full transition-colors duration-500",
                  fixed ? "bg-lime text-ink" : "bg-alert-tint text-alert",
                )}
                aria-hidden="true"
              >
                {fixed ? <Check className="h-4 w-4" strokeWidth={2.75} /> : <X className="h-4 w-4" strokeWidth={2.5} />}
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold leading-snug">{f.area}</span>
                {still ? (
                  <>
                    <span className="mt-0.5 block text-sm text-stone">
                      <span className="sr-only">Found: </span>
                      <s className="decoration-stone/50">{f.found}</s>
                    </span>
                    <span className="block text-sm font-medium text-malachite-deep">
                      <span className="sr-only">After: </span>
                      {f.fixed}
                    </span>
                  </>
                ) : (
                  <span
                    key={fixed ? "fixed" : "found"}
                    className={cn("check-swap mt-0.5 block text-sm", fixed ? "font-medium text-malachite-deep" : "text-stone")}
                  >
                    {fixed ? f.fixed : f.found}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 flex items-center justify-between gap-3 text-sm font-semibold">
        <span>{allFixed ? "Kept up to date every month" : `${total - fixedCount} things out of date or broken`}</span>
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full transition-colors duration-500",
            allFixed ? "bg-malachite" : "bg-alert",
          )}
          aria-hidden="true"
        />
      </p>
    </div>
  );
};

export default CheckReport;
