
import React from "react";
import "../style/components/home-partners.css";

const partners = [
  { name: "PAŞA Bank", logo: "/public/partners/pasha-bank.png" },
  { name: "JTI", logo: "/public/partners/jti.png" },
  { name: "P&G", logo: "/public/partners/pg.png" },
  { name: "SOCAR", logo: "/public/partners/socar.png" },
  { name: "PAŞA Holding", logo: "/public/partners/pasha-holding.png" },
  { name: "McDonald's", logo: "/public/partners/mcdonalds.png" },
  { name: "PwC", logo: "/public/partners/pwc.png" },
  { name: "TotalEnergies", logo: "/public/partners/totalenergies.png" },
];

function HomePartners() {
  return (
    <section className="home-partners">
      
      <div className="partners-heading">
        <span>ECOHUB / ƏMƏKDAŞLIQ</span>
        <h2>
          Tərəfdaşlarımız<span>.</span>
        </h2>
        <p>
          Daha yaxşı ətraf mühit və dayanıqlı gələcək
          naminə bizimlə birlikdə çalışan tərəfdaşlarımız.
        </p>
      </div>

      <div className="partners-marquee">
        <div className="partners-track">

          {[0, 1].map((group) => (
            <div
              className="partners-group"
              key={group}
              aria-hidden={group === 1}
            >
              {partners.map((partner) => (
                <div className="partner-logo" key={partner.name}>
                  <img
                    src={partner.logo}
                    alt={group === 0 ? partner.name : ""}
                  />
                </div>
              ))}
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default HomePartners;
