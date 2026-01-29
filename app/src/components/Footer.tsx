import { Linkedin, Twitter, Instagram, Mail, Apple, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import savv8Logo from "@/assets/savv8_logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const appStoreUrl = "#"; // Replace with actual App Store URL
  const playStoreUrl = "#"; // Replace with actual Play Store URL

  return (
    <footer className="bg-white/95 backdrop-blur-lg text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img
                src={savv8Logo}
                alt="Savv8"
                className="w-[150px] h-[150px]  object-contain"
              />
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Making savings smarter with AI-powered personalization. Download our app and join
              thousands discovering better deals every day.
            </p>
            {/* App Download Buttons */}
            <div className="flex flex-wrap gap-3 mb-6">
              <a href={appStoreUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  size="sm"
                  className="bg-black hover:bg-gray-800 text-white font-medium rounded-lg"
                >
                  <Apple className="w-4 h-4 mr-2" />
                  App Store
                </Button>
              </a>
              <a href={playStoreUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  size="sm"
                  className="bg-[#1CE783] hover:bg-[#17c972] text-black font-medium rounded-lg"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Google Play
                </Button>
              </a>
            </div>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@savv8.com"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-support"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-of-service"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/cookie-policy"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-support"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © {currentYear} Savv8 Technology Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
