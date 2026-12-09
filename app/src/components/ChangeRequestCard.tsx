import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useInViewOnce } from "@/hooks/useInViewOnce";

type Props = {
  request: string;
  className?: string;
  delay?: number;
  /** Business label shown on the card, e.g. "Café". */
  business?: string;
  /** When the card flips to Live, in ms after it comes into view. */
  flipAt?: number;
};

/**
 * An example change request that flips from "Sent to Savv8" to "Live on your site" once,
 * after the visitor can see it. Always labelled "Example": it shows how changes work,
 * it is not a real customer. Not a live region: it's a demonstration, not news.
 */
const ChangeRequestCard = ({ request, className, delay = 500, business, flipAt = 1200 }: Props) => {
  const [ref, seen] = useInViewOnce<HTMLElement>(0.6);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLive(true);
      return;
    }
    if (!seen) return;
    const id = window.setTimeout(() => setLive(true), flipAt);
    return () => window.clearTimeout(id);
  }, [seen, flipAt]);

  return (
    <figure
      ref={ref}
      className={cn("rise rounded-[22px] bg-white p-5 text-ink shadow-float", className)}
      style={{ ["--d" as string]: `${delay}ms` }}
    >
      <figcaption className="flex items-center justify-between text-xs font-medium text-stone">
        <span>{business ? `Example ${business.toLowerCase()}: change request` : "Example change request"}</span>
        <span className="rounded-full bg-paper px-2 py-0.5" aria-hidden="true">
          Example
        </span>
      </figcaption>
      <p className="mt-3 rounded-2xl rounded-tl-sm bg-paper px-4 py-3 text-[15px] leading-snug">{request}</p>
      <p className="mt-3 flex items-center gap-2 text-sm font-semibold">
        <span
          className={`grid h-6 w-6 place-items-center rounded-full ${live ? "bg-lime text-ink" : "bg-paper text-stone"}`}
          aria-hidden="true"
        >
          {live ? (
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-stone" />
          )}
        </span>
        {live ? "Live on your site" : "Sent to Savv8"}
      </p>
    </figure>
  );
};

export default ChangeRequestCard;
