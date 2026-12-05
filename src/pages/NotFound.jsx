import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Leaf } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import "../style/page/not-found.css";

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <main className="not-found">
      <div className="not-found-decoration not-found-decoration-one"></div>
      <div className="not-found-decoration not-found-decoration-two"></div>

      <div className="not-found-content">

        <div className="not-found-illustration">
          <span className="not-found-number">4</span>
          <div className="not-found-leaf">
            <img src="favicon.png" alt="EcoHub" />
          </div>
          <span className="not-found-number">4</span>
        </div>

        <div className="not-found-text">
          

          <h1>{t("notFound.title")}</h1>

          <p>{t("notFound.description")}</p>
        </div>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home">
            <ArrowLeft size={18} />
            {t("notFound.button")}
          </Link>

          <Link to="/projects" className="not-found-projects">
            {t("notFound.secondary")}
            <ArrowUpRight size={17} />
          </Link>
        </div>

      
      </div>
    </main>
  );
};

export default NotFound;