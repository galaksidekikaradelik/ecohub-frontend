
import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../hooks/useLanguage";
import "../../style/components/hero.css";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>
          {t("hero.title1")}
          <br />
          {t("hero.title2")}
          <br />
          {t("hero.title3")}
        </h1>

        <div className="hero-line"></div>

        <p>{t("hero.description")}</p>

        <Link to="/projects" className="hero-button">
          {t("hero.button")}
          <span>→</span>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
