import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useI18n } from "../i18n/useI18n";
import "../styles/Header.css";

export default function Header() {
  const { language, setLanguage, t } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleLanguage = () => {
    setLanguage(language === "sq" ? "en" : "sq");
  };

  const scrollToSection = (sectionId: string) => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 400);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        window.location.hash = sectionId;
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const goToHome = () => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    navigate("/");
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
  };

  const navSections: { id: string; labelKey: string }[] = [
    { id: "hero", labelKey: "footer.navHero" },
    { id: "about-us", labelKey: "footer.navMission" },
    { id: "rreth-nesh", labelKey: "footer.navAbout" },
    { id: "what-we-do", labelKey: "footer.navWhatWeDo" },
    { id: "how-we-work", labelKey: "footer.navHowWeWork" },
    { id: "who-we-work-with", labelKey: "footer.navWhoWeWorkWith" },
    { id: "founders", labelKey: "footer.navTeam" },
    { id: "board", labelKey: "footer.navBoard" },
    { id: "governance", labelKey: "footer.navGovernance" },
    { id: "contact", labelKey: "footer.navContact" },
  ];

  useEffect(() => {
    if (location.pathname === "/") {
      const hash = window.location.hash;
      if (hash) {
        const sectionId = hash.replace("#", "");
        const element = document.getElementById(sectionId);
        if (element) {
          setTimeout(() => element.scrollIntoView({ behavior: "smooth" }), 200);
        }
      }
    }
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMobileMenuOpen) setIsDropdownOpen(false);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isDropdownOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      const el = dropdownRef.current;
      if (!el) return;
      if (!el.contains(e.target as Node)) setIsDropdownOpen(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDropdownOpen(false);
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDropdownOpen]);

  return (
    <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <Link to="/" className="logo" aria-label={t("nav.home")}>
          <img
            src="/LogoLart.png"
            alt="IDEACT LAB Logo"
            className="header-logo-image"
          />
        </Link>

        <button
          className="hamburger-menu"
          aria-label="Open menu"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          <span className="hamburger-icon" />
        </button>

        <div className="desktop-nav">
          <nav>
            <div className="dropdown-container" ref={dropdownRef}>
              <button
                className="dropdown-trigger"
                type="button"
                aria-haspopup="menu"
                {...(isDropdownOpen ? { "aria-expanded": "true" as const } : { "aria-expanded": "false" as const })}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
              >
                {t("footer.navTitle")}
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="dropdown-arrow"
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {isDropdownOpen && (
                <div className="dropdown-menu" role="menu">
                  <button
                    onClick={goToHome}
                    className="dropdown-item"
                    role="menuitem"
                  >
                    {t("footer.navHero")}
                  </button>
                  {navSections.slice(1).map(({ id, labelKey }) => (
                    <button
                      key={id}
                      onClick={() => scrollToSection(id)}
                      className="dropdown-item"
                      role="menuitem"
                    >
                      {t(labelKey)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <button
            className="lang"
            onClick={toggleLanguage}
            aria-label={
              language === "sq" ? "Switch to English" : "Kalo në Shqip"
            }
          >
            {language === "sq" ? "SQ | EN" : "EN | SQ"}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div
            className="mobile-menu-overlay"
            role="dialog"
            aria-modal="true"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <nav
              className="mobile-menu-nav"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={goToHome} className="dropdown-item">
                {t("footer.navHero")}
              </button>
              {navSections.slice(1).map(({ id, labelKey }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="dropdown-item"
                >
                  {t(labelKey)}
                </button>
              ))}
              <button className="dropdown-item" onClick={toggleLanguage}>
                {language === "sq" ? "Switch to English" : "Kalo në Shqip"}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
