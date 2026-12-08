import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import wordmark from "@/assets/savv8_wordmark.png";

const links = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Packages", href: "/#packages" },
  { label: "Questions", href: "/#faq" },
  { label: "About", href: "/about" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-[0_1px_0_rgba(4,4,5,0.08)]" : ""
      }`}
    >
      <nav className="container flex h-16 max-w-6xl items-center justify-between md:h-20" aria-label="Main">
        <Link to="/" className="rounded-md focus-visible:outline-2" onClick={() => setOpen(false)}>
          <img src={wordmark} alt="Savv8 home" className="h-7 w-auto md:h-8" />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-[15px] font-medium text-gray-700 transition-colors hover:bg-mist hover:text-[#040405]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <Button
          asChild
          className="hidden h-11 rounded-full bg-[#040405] px-6 font-semibold text-white hover:bg-board md:inline-flex"
        >
          <a href="/#contact">Free website check</a>
        </Button>

        <button
          type="button"
          className="rounded-md p-2 text-[#040405] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-gray-200 bg-white md:hidden">
          <ul className="container flex flex-col gap-1 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 font-medium text-gray-800 hover:bg-mist"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <Button asChild className="h-12 w-full rounded-full bg-[#040405] font-semibold text-white">
                <a href="/#contact" onClick={() => setOpen(false)}>
                  Book a free website check
                </a>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
