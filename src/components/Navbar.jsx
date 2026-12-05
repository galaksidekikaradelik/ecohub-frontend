
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import "../style/components/navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const { language, changeLanguage, t } = useLanguage();

  const navLinks = [
    { title: t("navbar.home"), href: "/" },
    { title: t("navbar.projects"), href: "/projects" },
    { title: t("navbar.news"), href: "/news" },
    { title: t("navbar.partners"), href: "/partners" },
    { title: t("navbar.volunteers"), href: "/volunteers" },
    { title: t("navbar.about"), href: "/about" },
    { title: t("navbar.contact"), href: "/contact" },
  ];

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

  const handleLanguageChange = (lang) => {
    changeLanguage(lang);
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

      </div>
    </header>
  );
};

export default Navbar;
