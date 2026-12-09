import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ink" | "light" | "outline" | "outline-dark";

const variants: Record<Variant, { pill: string; chip: string }> = {
  primary: {
    pill: "bg-malachite text-ink hover:bg-malachite-hover",
    chip: "bg-ink text-malachite",
  },
  ink: {
    pill: "bg-ink text-white hover:bg-pine",
    chip: "bg-malachite text-ink",
  },
  light: {
    pill: "bg-white text-ink hover:bg-lime",
    chip: "bg-ink text-white",
  },
  outline: {
    pill: "bg-transparent text-ink ring-1 ring-inset ring-ink/25 hover:ring-ink",
    chip: "bg-ink text-white",
  },
  "outline-dark": {
    pill: "bg-transparent text-white ring-1 ring-inset ring-white/35 hover:ring-white",
    chip: "bg-white text-ink",
  },
};

type Props = {
  to: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
};

const isRoute = (to: string) => to.startsWith("/") && !to.includes("#");

/** A pill link with a round arrow chip: the site's one button shape. */
const Cta = ({ to, children, variant = "primary", className, onClick }: Props) => {
  const v = variants[variant];
  const cls = cn(
    "group inline-flex min-h-[52px] items-center justify-between gap-4 text-left rounded-full sm:whitespace-nowrap py-1.5 pl-6 pr-1.5 text-[15px] font-semibold transition-colors duration-200",
    v.pill,
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform duration-300 ease-out group-hover:rotate-45",
          v.chip,
        )}
      >
        <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.25} />
      </span>
    </>
  );

  return isRoute(to) ? (
    <Link to={to} className={cls} onClick={onClick}>
      {inner}
    </Link>
  ) : (
    <a href={to} className={cls} onClick={onClick}>
      {inner}
    </a>
  );
};

export default Cta;
