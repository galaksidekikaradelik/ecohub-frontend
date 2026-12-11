
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import "../style/components/navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { language, changeLanguage, t } = useLanguage();

  const navLinks = [
    { title: t("navbar.home"), href: "/" },
    { title: t("navbar.projects"), href: "/projects" },
    { title: t("navbar.news"), href: "/news" },
    { title: t("navbar.partners"), href: "/partners" },
    { title: t("navbar.about"), href: "/about" },
    { title: t("navbar.contact"), href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLanguageChange = (lang) => {
    changeLanguage(lang);
    setLanguageOpen(false);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">

        {/* Logo */}
        <NavLink to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <img src="/images/ecohub-ag-logo.png" alt="EcoHub" />
        </NavLink>

        {/* Desktop and mobile navigation */}
        <nav
          className={`navbar-menu ${
            mobileMenuOpen ? "mobile-menu-open" : ""
          }`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === "/"}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `navbar-link ${isActive ? "active" : ""}`
              }
            >
              {link.title}
            </NavLink>
          ))}
        </nav>

        {/* Language selector */}
        <div className="navbar-language">
          <button
            type="button"
            className={`language-button ${
              languageOpen ? "language-active" : ""
            }`}
            onClick={() => setLanguageOpen((prev) => !prev)}
            aria-expanded={languageOpen}
            aria-label={t("navbar.language")}
          >
            {language.toUpperCase()}
            <span className="language-arrow">⌄</span>
          </button>

          {languageOpen && (
            <div className="language-dropdown">
              <button
                type="button"
                className={language === "az" ? "selected" : ""}
                onClick={() => handleLanguageChange("az")}
              >
                AZ
              </button>

              <button
                type="button"
                className={language === "en" ? "selected" : ""}
                onClick={() => handleLanguageChange("en")}
              >
                EN
              </button>
            </div>
          )}
        </div>

        {/* Hamburger */}
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </header>
  );
};

export default Navbar;
