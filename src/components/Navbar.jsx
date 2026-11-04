
import React from "react";
import "../style/components/navbar.css";

const navLinks = [
  { title: "Haqqımızda", href: "#about" },
  { title: "Fəaliyyət istiqamətləri", href: "#activities" },
  { title: "Layihələr", href: "#projects" },
  { title: "Təsirimiz", href: "#impact" },
  { title: "Xəbərlər", href: "#news" },
  { title: "Əlaqə", href: "#contact" },
];

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <a href="/" className="navbar-logo">
          <img src="/images/ecohub-logo-white.png" alt="EcoHub" />
        </a>

        {/* Navigation */}
        <nav className="navbar-menu">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar-link"
            >
              {link.title}
            </a>
          ))}
        </nav>

        {/* Language */}
        <div className="navbar-language">
          <button
            type="button"
            className="language-button"
            aria-label="Dil seçimi"
          >
            AZ
            <span className="language-arrow">⌄</span>
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
