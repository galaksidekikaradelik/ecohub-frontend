
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "../style/components/navbar.css";

const navLinks = [
  { title: "ƏSAS SƏHİFƏ", href: "/" },
  { title: "LAYİHƏLƏR", href: "/projects" },
  { title: "XƏBƏRLƏR", href: "/news" },
  { title: "TƏRƏFDAŞLAR", href: "/partners" },
  { title: "KÖNÜLLÜLƏRİMİZ", href: "/volunteers" },
  { title: "HAQQIMIZDA", href: "/about" },
  { title: "ƏLAQƏ", href: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [languageOpen, setLanguageOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const changeLanguage = (lang) => {
    setLanguage(lang);
    setLanguageOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">

        {/* Logo */}
        <NavLink to="/" className="navbar-logo">
          <img
            src="/images/ecohub-logo-white.webp"
            alt="EcoHub"
          />
        </NavLink>

        {/* Navigation */}
        <nav className="navbar-menu">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === "/"}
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
            onClick={() => setLanguageOpen(!languageOpen)}
            aria-expanded={languageOpen}
            aria-label="Dil seçimi"
          >
            {language}
            <span className="language-arrow">⌄</span>
          </button>

          {languageOpen && (
            <div className="language-dropdown">
              <button
                type="button"
                className={language === "AZ" ? "selected" : ""}
                onClick={() => changeLanguage("AZ")}
              >
                AZ
              </button>

              <button
                type="button"
                className={language === "EN" ? "selected" : ""}
                onClick={() => changeLanguage("EN")}
              >
                EN
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Navbar;
