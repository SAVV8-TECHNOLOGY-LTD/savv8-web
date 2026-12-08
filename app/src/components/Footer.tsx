import { Link } from "react-router-dom";
import wordmark from "@/assets/savv8_wordmark.png";
import { contact } from "@/content/site";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white text-[#040405]">
      <div className="container grid max-w-6xl gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src={wordmark} alt="Savv8" className="h-7 w-auto" />
          <p className="mt-4 max-w-sm text-gray-700">
            Websites for independent pubs, bars and restaurants, built, hosted and kept up to date for
            one monthly fee.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-4 inline-block font-semibold text-malachite-deep underline underline-offset-4"
          >
            {contact.email}
          </a>
        </div>

        <nav aria-label="Savv8">
          <h2 className="font-display font-semibold">Savv8</h2>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li><a href="/#how-it-works" className="hover:text-[#040405]">How it works</a></li>
            <li><a href="/#packages" className="hover:text-[#040405]">Packages</a></li>
            <li><Link to="/about" className="hover:text-[#040405]">About</Link></li>
            <li><Link to="/contact" className="hover:text-[#040405]">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="font-display font-semibold">Legal</h2>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li><Link to="/privacy-policy" className="hover:text-[#040405]">Privacy policy</Link></li>
            <li><Link to="/terms-of-service" className="hover:text-[#040405]">Terms</Link></li>
            <li><Link to="/cookie-policy" className="hover:text-[#040405]">Cookie policy</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-gray-200">
        <p className="container max-w-6xl py-6 text-sm text-gray-600">
          © {year} Savv8 Technology Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
