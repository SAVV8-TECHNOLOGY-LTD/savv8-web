import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ink" | "light" | "outline";

const variants: Record<Variant, string> = {
  primary: "btn-malachite",
  ink: "btn-ink",
  light: "btn-light",
  outline: "btn-line",
};

type Props = {
  to: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
};

const isRoute = (to: string) => to.startsWith("/");

/** The site's one button shape, as a link. */
const Cta = ({ to, children, variant = "primary", className, onClick }: Props) => {
  const cls = cn("btn", variants[variant], className);
  return isRoute(to) ? (
    <Link to={to} className={cls} onClick={onClick}>
      {children}
    </Link>
  ) : (
    <a href={to} className={cls} onClick={onClick}>
      {children}
    </a>
  );
};

export default Cta;
