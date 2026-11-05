
import React from "react";
import "../../style/components/home-partners.css";

const partners = [
  { name: "PAŞA Bank", logo: "/partners/pasha-bank.png" },
  { name: "JTI", logo: "/partners/jti.png" },
  { name: "P&G", logo: "/partners/pg.png" },
  { name: "SOCAR", logo: "/partners/socar.png" },
  { name: "PAŞA Holding", logo: "/partners/pasha-holding.png" },
  { name: "McDonald's", logo: "/partners/mcdonalds.png" },
  { name: "PwC", logo: "/partners/pwc.png" },
  { name: "TotalEnergies", logo: "/partners/totalenergies.png" },
];

function HomePartners() {
  return (
    <section className="home-partners">
      
      <div className="partners-heading">
        <h2>
          Tərəfdaşlarımız<span>.</span>
        </h2>
        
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
