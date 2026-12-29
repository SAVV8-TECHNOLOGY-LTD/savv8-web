import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Cta from "@/components/Cta";
import wordmark from "@/assets/savv8_wordmark.png";
import { websiteCheck } from "@/content/site";

const links = [
  { label: "Who we help", href: "/#sectors" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pubs, bars and restaurants", href: "/pubs-bars-restaurants" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // Pages with their own form scroll to it; everywhere else goes to the contact page.
  const ctaHref = pathname === "/" || pathname === "/pubs-bars-restaurants" ? "#contact" : "/contact";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled || open ? "shadow-[0_1px_0_#b9c4bc]" : ""
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-[4px] focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav className="wrap flex h-[68px] items-center justify-between gap-6 lg:h-20" aria-label="Main">
        <Link to="/" className="shrink-0 rounded-md">
          <img src={wordmark} alt="Savv8 home" width={255} height={76} className="h-8 w-auto md:h-9" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const current = !l.href.includes("#") && pathname === l.href;
            return (
              // "How it works" waits for xl so the header fits on one line at 1024.
              <li key={l.href} className={l.href === "/#how-it-works" ? "hidden xl:block" : undefined}>
                <Link
                  to={l.href}
                  aria-current={current ? "page" : undefined}
                  className={`whitespace-nowrap rounded-[4px] px-3 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-sage ${
                    current ? "underline decoration-bottle decoration-1 !underline-offset-8" : ""
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Cta to={ctaHref} variant="ink" className="hidden min-h-[44px] px-5 text-[15px] lg:inline-flex">
          {websiteCheck.cta}
        </Cta>

        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center rounded-[4px] text-ink hover:bg-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-68px)] overflow-y-auto border-t border-border bg-white lg:hidden">
          <ul className="wrap flex flex-col py-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-border py-4 font-display text-[1.6rem] text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-5 pb-3">
              <Cta to={ctaHref} variant="ink" onClick={() => setOpen(false)} className="w-full">
                {websiteCheck.cta}
              </Cta>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
