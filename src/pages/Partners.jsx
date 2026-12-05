
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../hooks/useLanguage";
import { getPartners } from "../services/partnerService";
import "../style/page/partners.css";

function Partners() {
  const { t } = useLanguage();

  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        setError(false);

        const data = await getPartners();
        setPartners(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Tərəfdaşların yüklənmə xətası:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  return (
    <main className="partners-page">

      <section className="partners-hero">
        <div
          className="partners-hero-content"
          data-aos="fade-up"
        >
          <h1>
            {t("partnersPage.heroTitle1")}
            <br />
            {t("partnersPage.heroTitle2")}
          </h1>

          <p>
            {t("partnersPage.heroDescription")}
          </p>
        </div>
      </section>

      <section className="partners-section">

        <div
          className="partners-heading"
          data-aos="fade-up"
        >
          <h2>{t("partnersPage.sectionTitle")}</h2>
        </div>

        {loading ? (
          <div className="partners-loading">
            {t("partnersPage.loading")}
          </div>
        ) : error ? (
          <div className="partners-error">
            {t("partnersPage.error")}
          </div>
        ) : partners.length === 0 ? (
          <div className="partners-empty">
            {t("partnersPage.empty")}
          </div>
        ) : (
          <div className="partners-grid">
            {partners.map((partner, index) => {
              const logo = (
                <img
                  src={partner.logoUrl}
                  alt={partner.name}
                  loading="lazy"
                />
              );

              return (
                <div
                  className="partner-card"
                  key={partner.id}
                  data-aos="zoom-in"
                  data-aos-delay={(index % 4) * 100}
                >
                  {partner.websiteUrl ? (
                    <a
                      href={partner.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${partner.name} ${t("partnersPage.websiteLabel")}`}
                      className="partner-link"
                    >
                      {logo}
                    </a>
                  ) : (
                    logo
                  )}
                </div>
              );
            })}
          </div>
        )}

      </section>

      <section
        className="partners-cta"
        data-aos="fade-up"
      >
        <div className="partners-cta-content">
          <h2>
            {t("partnersPage.ctaTitle")}
          </h2>

          <p>
            {t("partnersPage.ctaDescription")}
          </p>

          <Link
            to="/contact"
            className="partners-cta-button"
          >
            {t("partnersPage.ctaButton")}
            <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Partners;
