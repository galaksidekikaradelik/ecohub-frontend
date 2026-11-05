
import React from "react";
import { Link } from "react-router-dom";
import "../style/page/partners.css";

const partners = [
  { name: "ADA University", logo: "ada-university.png" },
  { name: "ADRA", logo: "adra.png" },
  { name: "Araz", logo: "araz.png" },
  { name: "Bakcell", logo: "bakcell.png" },
  { name: "Bravo", logo: "bravo.png" },
  { name: "Carlsberg Azerbaijan", logo: "carlsberg-azerbaijan.png" },
  { name: "Coca-Cola", logo: "coca-cola.png" },
  { name: "Ekologiya Nazirliyi", logo: "ecology-ministry.png" },
  { name: "GETF", logo: "getf.png" },
  { name: "Global Water Challenge", logo: "global-water-challenge.png" },
  { name: "JTI", logo: "jti.png" },
  { name: "LU-MUN", logo: "lu-mun.png" },
  { name: "McDonald's", logo: "mcdonalds.png" },
  { name: "PACT", logo: "pact.png" },
  { name: "PASHA Bank", logo: "pasha-bank.png" },
  { name: "PASHA Holding", logo: "pasha-holding.png" },
  { name: "P&G", logo: "pg.png" },
  { name: "PwC", logo: "pwc.png" },
  { name: "SOCAR", logo: "socar.png" },
  { name: "Dövlət Su Agentliyi", logo: "state-water-agency.png" },
  { name: "Təmiz Şəhər", logo: "temiz-seher.png" },
  { name: "TotalEnergies", logo: "totalenergies.png" },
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
          <span>ECOHUB / TƏRƏFDAŞLAR</span>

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
          <span>BİRLİKDƏ DAHA GÜCLÜYÜK</span>

          <h2>Tərəfdaşlarımız</h2>

          <p>
            Ortaq məqsədlərimiz və güclü əməkdaşlığımız
            sayəsində daha yaşıl gələcək qururuq.
          </p>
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

          <span>GƏLƏCƏYİ BİRLİKDƏ QURAQ</span>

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
