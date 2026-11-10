
import React from "react";
import { Link } from "react-router-dom";
import "../style/page/partners.css";

const partners = [
  { name: "ADA University", logo: "ada-university.webp", website: "" },
  { name: "ADRA", logo: "adra.webp", website: "" },
  { name: "Araz", logo: "araz.webp", website: "" },
  { name: "Bakcell", logo: "bakcell.webp", website: "" },
  { name: "Bravo", logo: "bravo.webp", website: "" },
  { name: "Carlsberg Azerbaijan", logo: "carlsberg-azerbaijan.webp", website: "" },
  { name: "Coca-Cola", logo: "coca-cola.webp", website: "" },
  { name: "Ekologiya Nazirliyi", logo: "ecology-ministry.webp", website: "" },
  { name: "GETF", logo: "getf.webp", website: "" },
  { name: "Global Water Challenge", logo: "global-water-challenge.webp", website: "" },
  { name: "JTI", logo: "jti.webp", website: "" },
  { name: "LU-MUN", logo: "lu-mun.webp", website: "" },
  { name: "McDonald's", logo: "mcdonalds.webp", website: "" },
  { name: "PACT", logo: "pact.webp", website: "" },
  { name: "PASHA Bank", logo: "pasha-bank.webp", website: "" },
  { name: "PASHA Holding", logo: "pasha-holding.webp", website: "" },
  { name: "P&G", logo: "pg.webp", website: "" },
  { name: "PwC", logo: "pwc.webp", website: "" },
  { name: "SOCAR", logo: "socar.webp", website: "" },
  { name: "Dövlət Su Agentliyi", logo: "state-water-agency.webp", website: "" },
  { name: "Təmiz Şəhər", logo: "temiz-seher.webp", website: "" },
  { name: "TotalEnergies", logo: "totalenergies.webp", website: "" },
];

function Partners() {
  return (
    <main className="partners-page">

      {/* HERO SECTION */}
      <section className="partners-hero">
        <div
          className="partners-hero-content"
          data-aos="fade-up"
        >
          <h1>
            Güclü tərəfdaşlıq,
            <br />
            dayanıqlı gələcək.
          </h1>

          <p>
            Ətraf mühitin qorunması və dayanıqlı inkişaf
            naminə bizimlə birlikdə çalışan tərəfdaşlarımız.
          </p>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section className="partners-section">

        <div
          className="partners-heading"
          data-aos="fade-up"
        >
          <h2>Tərəfdaşlarımız</h2>
        </div>

        {/* PARTNERS GRID */}
        <div className="partners-grid">
          {partners.map((partner, index) => {
            const logo = (
              <img
                src={`/partners/${partner.logo}`}
                alt={partner.name}
                loading="lazy"
              />
            );

            return (
              <div
                className="partner-card"
                key={partner.logo}
                data-aos="zoom-in"
                data-aos-delay={(index % 4) * 100}
              >
                {partner.website ? (
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${partner.name} veb-saytına keç`}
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

      </section>

      {/* BOTTOM CTA */}
      <section
        className="partners-cta"
        data-aos="fade-up"
      >
        <div className="partners-cta-content">
          <h2>
            Siz də tərəfdaşımız olun!
          </h2>

          <p>
            Ekoloji təşəbbüslərimizə qoşulun, ortaq
            layihələr həyata keçirək və daha dayanıqlı
            gələcəyin qurulmasına birlikdə töhfə verək.
          </p>

          <Link
            to="/contact"
            className="partners-cta-button"
          >
            Tərəfdaşlıq üçün müraciət et
            <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Partners;
