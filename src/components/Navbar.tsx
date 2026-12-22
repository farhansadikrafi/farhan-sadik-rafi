import { useState, useEffect, useRef, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Sun, Moon } from "lucide-react";
import profileAvatar from "@/assets/rafi.jpeg";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/language";

type NavLinkItem = {
  name: string;
  href: string;
  section: string;
};

type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "theme";
const HOVER_DELAY_MS = 5000;

const navLinks: NavLinkItem[] = [
  { name: "Home", href: "/", section: "home" },
  { name: "Thesis", href: "/#thesis", section: "thesis" },
  { name: "Publications", href: "/#publications", section: "publications" },
  { name: "Skills", href: "/#skills", section: "skills" },
  { name: "Professional Milestones", href: "/#milestones", section: "milestones" },
  { name: "Contact", href: "/#contact", section: "contact" },
];

const homeSections = ["home", "thesis", "publications", "milestones", "skills", "contact"];

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";

  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  if (window.matchMedia) {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
  }

  return "dark";
}

function applyThemeToDocument(theme: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
}

function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (element) {
    const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - 80);
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>("home");
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const hoverTimerRef = useRef<number | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const navLabelKey: Record<string, Parameters<typeof t>[0]> = {
    Home: "nav.home",
    Thesis: "nav.thesis",
    Publications: "nav.publications",
    Skills: "nav.skills",
    "Professional Milestones": "nav.milestones",
    Contact: "nav.contact",
  };

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const toggleTheme = () => {
    clearHoverTimer();
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleThemeMouseEnter = () => {
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      setTheme((prev) => (prev === "dark" ? "light" : "dark"));
      hoverTimerRef.current = null;
    }, HOVER_DELAY_MS);
  };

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
    let frameId: number | undefined;
    if (location.hash) {
      frameId = window.requestAnimationFrame(() => scrollToSection(location.hash.slice(1)));
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
    };
  }, [location.pathname, location.hash]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, link: NavLinkItem) => {
    setIsOpen(false); // close the mobile menu

    e.preventDefault();
    const sectionId = link.section;

    if (location.pathname !== "/") {
      // Go to the home page first, then scroll to the section
      navigate(link.href);
    } else {
      scrollToSection(sectionId);
    }
  };

  const isActive = (link: NavLinkItem) => {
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
        clearHoverTimer();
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
        className={`navigation-touch-trigger absolute right-4 top-3 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] hover:bg-white/10 hover:text-white ${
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
              {avatarFailed ? (
                <span
                  role="img"
                  aria-label="Farhan Sadik Rafi"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold tracking-wide text-white ring-2 ring-white/60 transition-transform group-hover/logo:scale-105"
                >
                  FR
                </span>
              ) : (
                <img
                  src={profileAvatar}
                  alt="Farhan Sadik Rafi"
                  width={44}
                  height={44}
                  decoding="async"
                  onError={() => setAvatarFailed(true)}
                  className="h-11 w-11 shrink-0 rounded-full bg-white object-cover object-top ring-2 ring-white/60 shadow-md shadow-black/40 transition-transform group-hover/logo:scale-105"
                />
              )}
              <div className="hidden sm:block leading-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                <p className="font-serif text-lg font-semibold tracking-tight text-white">
                  Farhan Sadik Rafi
                </p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white/90">
                  Aeronautical Engineer
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-0.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`px-2 py-2 rounded-lg text-xs font-medium transition-all duration-300 lg:px-3 lg:text-sm ${
                    isActive(link)
                      ? "text-white bg-white/10 border-b-2 border-primary"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {t(navLabelKey[link.name])}
                </Link>
              ))}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                title={
                  theme === "dark"
                    ? "Click to switch to Light mode (or hover 5s)"
                    : "Click to switch to Dark mode (or hover 5s)"
                }
                onClick={toggleTheme}
                onMouseEnter={handleThemeMouseEnter}
                onMouseLeave={clearHoverTimer}
                className="text-white/90 hover:text-white hover:bg-white/10"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <LanguageSwitcher />
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] hover:bg-white/10 hover:text-white"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden py-4 border-t border-white/20 animate-in slide-in-from-top-2 duration-200 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                      isActive(link)
                        ? "text-white bg-white/10 border-l-2 border-primary"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {t(navLabelKey[link.name])}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={toggleTheme}
                  onMouseEnter={handleThemeMouseEnter}
                  onMouseLeave={clearHoverTimer}
                  className="flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
                  {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
                <LanguageSwitcher mobile />
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
