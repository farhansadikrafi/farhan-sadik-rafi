import { useState, useEffect, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import profileAvatar from "@/assets/farhan-profile-avatar.jpeg.asset.json";

type NavLinkItem = {
  name: string;
  href: string;
  section: string | null;
};

const navLinks: NavLinkItem[] = [
  { name: "Home", href: "/", section: "home" },
  { name: "Portfolio", href: "/portfolio", section: null },
  { name: "Thesis", href: "/#thesis", section: "thesis" },
  { name: "Publications", href: "/#publications", section: "publications" },
  { name: "Skills", href: "/#skills", section: "skills" },
  { name: "Contact", href: "/#contact", section: "contact" },
];

const homeSections = ["home", "thesis", "publications", "skills", "contact"];

function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>("home");
  const location = useLocation();
  const navigate = useNavigate();

  // Track the active section while scrolling on the home page
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of homeSections) {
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

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, link: NavLinkItem) => {
    setIsOpen(false); // close the mobile menu

    // Portfolio uses normal router navigation
    if (!link.section) {
      return;
    }

    e.preventDefault();
    const sectionId = link.section;

    if (location.pathname !== "/") {
      // Go to the home page first, then scroll to the section
      navigate(link.href);
      setTimeout(() => scrollToSection(sectionId), 100);
    } else {
      scrollToSection(sectionId);
    }
  };

  const isActive = (link: NavLinkItem) => {
    if (link.href === "/portfolio") return location.pathname === "/portfolio";
    if (location.pathname === "/" && link.section) {
      return activeSection === link.section;
    }
    return false;
  };

  return (
    <header
      className="navigation-reveal group/nav fixed inset-x-0 top-0 z-50 h-16"
      onMouseEnter={() => setIsRevealed(true)}
      onMouseLeave={() => {
        setIsRevealed(false);
        setIsOpen(false);
      }}
    >
      <Button
        variant="ghost"
        size="icon"
        aria-label={isRevealed ? "Hide navigation" : "Show navigation"}
        aria-expanded={isRevealed}
        aria-controls="main-navigation"
        className={`navigation-touch-trigger absolute right-4 top-3 text-muted-foreground ${
          isRevealed ? "hidden" : ""
        }`}
        onClick={() => setIsRevealed(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={`pointer-events-none -translate-y-2 border-b border-transparent bg-transparent opacity-0 transition-all duration-200 group-hover/nav:pointer-events-auto group-hover/nav:translate-y-0 group-hover/nav:opacity-100 group-focus-within/nav:pointer-events-auto group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100 motion-reduce:transition-none ${
          isRevealed ? "pointer-events-auto translate-y-0 opacity-100" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="group/logo flex items-center gap-3">
              <img
                src={profileAvatar.url}
                alt="Farhan Sadik Rafi"
                className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-border/70 transition-transform group-hover/logo:scale-110"
              />
              <div className="hidden sm:block font-serif font-semibold text-lg text-gray-900">
                <p>Farhan Sadik Rafi</p>
                <p className="text-sm font-normal text-gray-600">Aeronautical Engineer</p>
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
                      ? "text-primary bg-primary/10 border-b-2 border-primary"
                      : "text-muted-foreground hover:text-primary hover:bg-primary/10"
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
              className="md:hidden text-muted-foreground hover:text-primary"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden py-4 border-t border-border animate-in slide-in-from-top-2 duration-200">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                      isActive(link)
                        ? "text-primary bg-primary/10 border-l-2 border-primary"
                        : "text-muted-foreground hover:text-primary hover:bg-primary/10"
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
    </header>
  );
}