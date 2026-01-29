import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Apple, Play } from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import savv8Logo from "@/assets/savv8_logo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const appStoreUrl = "#"; // Replace with actual App Store URL
  const playStoreUrl = "#"; // Replace with actual Play Store URL

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems = [
    { label: "About", path: "/about" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-lg shadow-md" 
          : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={handleLogoClick}>
              <img src={savv8Logo} alt="Savv8" className="w-[150px] h-[350px]  object-contain" />
            
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-medium transition-colors px-3 py-2 rounded-lg ${
                  location.pathname === item.path
                    ? "text-black bg-[#1CE783]" 
                    : "text-gray-700 hover:text-black hover:bg-[#E6FFF2]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions - Download Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a href={appStoreUrl} target="_blank" rel="noopener noreferrer">
              <Button
                size="sm"
                className="bg-black hover:bg-gray-800 text-white font-medium rounded-full px-4"
              >
                <Apple className="w-4 h-4 mr-2" />
                App Store
              </Button>
            </a>
            <a href={playStoreUrl} target="_blank" rel="noopener noreferrer">
              <Button
                size="sm"
                className="bg-[#1CE783] hover:bg-[#17c972] text-black font-medium rounded-full px-4"
              >
                <Play className="w-4 h-4 mr-2" />
                Google Play
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 animate-fade-in">
            <div className="flex flex-col space-y-1 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 font-medium transition-colors rounded-lg mx-2 ${
                    location.pathname === item.path
                      ? "text-black bg-[#1CE783]" 
                      : "text-gray-700 hover:text-black hover:bg-[#E6FFF2]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-2 pt-4 space-y-2">
                <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="block">
                  <Button
                    className="w-full bg-black hover:bg-gray-800 text-white font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Apple className="w-4 h-4 mr-2" />
                    Download on App Store
                  </Button>
                </a>
                <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="block">
                  <Button
                    className="w-full bg-[#1CE783] hover:bg-[#17c972] text-black font-semibold"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Get on Google Play
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
