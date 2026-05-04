import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plane, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/", section: "home" },
  { name: "Portfolio", href: "/portfolio", section: null },
  { name: "About", href: "/#about", section: "about" },
  { name: "Thesis", href: "/#thesis", section: "thesis" },
  { name: "Skills", href: "/#skills", section: "skills" },
  { name: "Contact", href: "/#contact", section: "contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>("home");
  const location = useLocation();
  const navigate = useNavigate();

  // Track active section based on scroll position
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const handleScroll = () => {
      const sections = ["home", "about", "thesis", "skills", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const handleNavClick = (e: React.MouseEvent, link: typeof navLinks[0]) => {
    setIsOpen(false); // Close mobile menu

    // If it's the portfolio page, use regular navigation
    if (link.href === "/portfolio") {
      return; // Let Link handle it
    }

    // For hash links or home
    if (link.section) {
      e.preventDefault();
      
      if (location.pathname !== "/") {
        // Navigate to home first, then scroll
        navigate("/");
        setTimeout(() => {
          const element = document.getElementById(link.section!);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      } else {
        // Already on home, just scroll
        const element = document.getElementById(link.section);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  const isActive = (link: typeof navLinks[0]) => {
    if (link.href === "/portfolio") return location.pathname === "/portfolio";
    if (location.pathname === "/" && link.section) {
      return activeSection === link.section;
    }
    return false;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-teal-500 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
              <Plane className="h-5 w-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-semibold">Farhan Sadik Rafi</div>
              <div className="text-slate-400 text-xs">Aeronautical Engineer</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(link)
                    ? "text-sky-400 bg-sky-400/10 border-b-2 border-sky-400"
                    : "text-slate-300 hover:text-sky-400 hover:bg-sky-400/10"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-slate-300 hover:text-sky-400"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-slate-800 animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive(link)
                      ? "text-sky-400 bg-sky-400/10 border-l-2 border-sky-400"
                      : "text-slate-300 hover:text-sky-400 hover:bg-sky-400/10"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
