import { Link, useLocation } from "react-router-dom";
import wordmarkLight from "@/assets/savv8_wordmark_light.png";
import Cta from "@/components/Cta";
import { contact, websiteCheck } from "@/content/site";
import { NightStreet } from "@/components/shop/Street";
import { company } from "@/content/legal";

const Footer = () => {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  // Same rule as the header: pages with their own form scroll to it.
  const ctaHref = pathname === "/" || pathname === "/pubs-bars-restaurants" ? "#contact" : "/contact";
  const linkCls = "hover:underline";

  return (
    <footer className="on-dark bg-[#0B231D] text-white">
      <div className="pt-16">
        <NightStreet />
      </div>
      <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <img src={wordmarkLight} alt="Savv8" width={255} height={76} className="h-9 w-auto" />
          <p className="display-3 mt-8 max-w-md text-white">
            Websites for independent local businesses, built and kept up to date for one monthly fee.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Cta to={ctaHref} variant="primary">
              {websiteCheck.cta}
            </Cta>
            <a href={`mailto:${contact.email}`} className="font-medium underline">
              {contact.email}
            </a>
          </div>
        </div>

        <nav aria-label="Savv8">
          <h2 className="font-medium">Savv8</h2>
          <ul className="mt-4 space-y-3">
            <li><Link to="/#sectors" className={linkCls}>Who we help</Link></li>
            <li><Link to="/#how-it-works" className={linkCls}>How it works</Link></li>
            <li><Link to="/pubs-bars-restaurants" className={linkCls}>Pubs, bars and restaurants</Link></li>
            <li><Link to="/about" className={linkCls}>About</Link></li>
            <li><Link to="/contact" className={linkCls}>Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="font-medium">Legal</h2>
          <ul className="mt-4 space-y-3">
            <li><Link to="/privacy-policy" className={linkCls}>Privacy policy</Link></li>
            <li><Link to="/terms-of-service" className={linkCls}>Terms</Link></li>
            <li><Link to="/cookie-policy" className={linkCls}>Cookie policy</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/20">
        <div className="wrap flex flex-col gap-2 py-6 text-sm sm:flex-row sm:justify-between">
          <p>© {year} {company.name}. Registered in England and Wales, company number {company.number}. All rights reserved.</p>
          <p>Based in {contact.area}, working with businesses across the county.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
