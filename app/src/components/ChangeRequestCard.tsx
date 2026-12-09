import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  request: string;
  className?: string;
  delay?: number;
  /** Business label shown on the card, e.g. "Café". */
  business?: string;
  /** When the card flips to Live, in ms after load. */
  flipAt?: number;
};

/**
 * An example change request that flips from "Sent to Savv8" to "Live on your site" once.
 * Always labelled "Example": it shows how changes work, it is not a real customer.
 */
const ChangeRequestCard = ({ request, className, delay = 500, business, flipAt = 1900 }: Props) => {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLive(true);
      return;
    }
    const id = window.setTimeout(() => setLive(true), flipAt);
    return () => window.clearTimeout(id);
  }, [flipAt]);

  return (
    <figure
      className={cn("rise rounded-[22px] bg-white p-5 text-ink shadow-float", className)}
      style={{ ["--d" as string]: `${delay}ms` }}
      aria-label="Example of a change request"
    >
      <figcaption className="flex items-center justify-between text-xs font-medium text-stone">
        <span>{business ? `${business}: change request` : "Change request"}</span>
        <span className="rounded-full bg-paper px-2 py-0.5">Example</span>
      </figcaption>
      <p className="mt-3 rounded-2xl rounded-tl-sm bg-paper px-4 py-3 text-[15px] leading-snug">{request}</p>
      <p className="mt-3 flex items-center gap-2 text-sm font-semibold" role="status" aria-live="polite">
        <span
          className={`grid h-6 w-6 place-items-center rounded-full ${live ? "bg-lime text-ink" : "bg-paper text-stone"}`}
          aria-hidden="true"
        >
          {live ? (
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          ) : (
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-stone" />
          )}
        </span>
        {live ? "Live on your site" : "Sent to Savv8"}
      </p>
    </figure>
  );
};

export default ChangeRequestCard;
