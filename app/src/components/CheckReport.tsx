import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { exampleCheck } from "@/content/site";
import { prefersReducedMotion, useInViewOnce } from "@/hooks/useInViewOnce";

type Props = { className?: string; delay?: number };

/**
 * The home hero's proof: an example website check. Every finding keeps what we found
 * (struck through once fixed) with what it looks like after Savv8 takes over beneath it,
 * so the card ends on the before and the after together. Fixes land one by one after
 * the card has been in view long enough to read the problems; with reduced motion all
 * four show fixed straight away. The space for each fix is reserved, so nothing jumps.
 * Always labelled "Example": it shows how a check reads, not a real customer's results.
 */
const CheckReport = ({ className, delay = 400 }: Props) => {
  const [ref, seen] = useInViewOnce<HTMLDivElement>(0.5);
  const [fixedCount, setFixedCount] = useState(0);
  const total = exampleCheck.findings.length;

  useEffect(() => {
    if (prefersReducedMotion()) {
      setFixedCount(total);
      return;
    }
    if (!seen) return;
    // Give the visitor time to read the headline and the problems first.
    const timers = exampleCheck.findings.map((_, i) =>
      window.setTimeout(() => setFixedCount(i + 1), 2400 + i * 750),
    );
    return () => timers.forEach(clearTimeout);
  }, [seen, total]);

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
            <li key={f.area} className="grid grid-cols-[1.75rem_1fr] gap-x-3 py-3">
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
                <span
                  className={cn(
                    "mt-0.5 block text-sm text-stone decoration-stone/60 transition-[text-decoration-color] duration-500",
                    fixed && "line-through",
                  )}
                >
                  <span className="sr-only">Found: </span>
                  {f.found}
                </span>
                <span
                  className={cn(
                    "block text-sm font-medium text-malachite-deep",
                    fixed ? "check-swap visible" : "invisible",
                  )}
                >
                  <span className="sr-only">Fixed: </span>
                  {f.fixed}
                </span>
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 flex items-center gap-2.5 text-sm font-semibold">
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full transition-colors duration-500",
            fixedCount === total ? "bg-malachite" : "bg-alert",
          )}
          aria-hidden="true"
        />
        <span>
          {total} found · {fixedCount} fixed
          {fixedCount === total && <span className="font-medium text-stone"> · then kept up to date</span>}
        </span>
      </p>
    </div>
  );
};

export default CheckReport;
