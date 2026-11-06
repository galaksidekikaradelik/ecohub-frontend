
import React from "react";
import { Link } from "react-router-dom";
import "../style/page/partners.css";

const partners = [
  { name: "ADA University", logo: "ada-university.webp" },
  { name: "ADRA", logo: "adra.webp" },
  { name: "Araz", logo: "araz.webp" },
  { name: "Bakcell", logo: "bakcell.webp" },
  { name: "Bravo", logo: "bravo.webp" },
  { name: "Carlsberg Azerbaijan", logo: "carlsberg-azerbaijan.webp" },
  { name: "Coca-Cola", logo: "coca-cola.webp" },
  { name: "Ekologiya Nazirliyi", logo: "ecology-ministry.webp" },
  { name: "GETF", logo: "getf.webp" },
  { name: "Global Water Challenge", logo: "global-water-challenge.webp" },
  { name: "JTI", logo: "jti.webp" },
  { name: "LU-MUN", logo: "lu-mun.webp" },
  { name: "McDonald's", logo: "mcdonalds.webp" },
  { name: "PACT", logo: "pact.webp" },
  { name: "PASHA Bank", logo: "pasha-bank.webp" },
  { name: "PASHA Holding", logo: "pasha-holding.webp" },
  { name: "P&G", logo: "pg.webp" },
  { name: "PwC", logo: "pwc.webp" },
  { name: "SOCAR", logo: "socar.webp" },
  { name: "Dövlət Su Agentliyi", logo: "state-water-agency.webp" },
  { name: "Təmiz Şəhər", logo: "temiz-seher.webp" },
  { name: "TotalEnergies", logo: "totalenergies.webp" },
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

        {/* HEADING */}
        <div
          className="partners-heading"
          data-aos="fade-up"
        >
          <h2>Tərəfdaşlarımız</h2>
        </div>

        {/* PARTNERS GRID */}
        <div className="partners-grid">
          {partners.map((partner, index) => (
            <div
              className="partner-card"
              key={partner.logo}
              data-aos="zoom-in"
              data-aos-delay={(index % 4) * 100}
            >
              <img
                src={`/partners/${partner.logo}`}
                alt={partner.name}
                loading="lazy"
              />
            </div>
          ))}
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
