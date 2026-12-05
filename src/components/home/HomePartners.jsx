import React from "react";
import { useLanguage } from "../../hooks/useLanguage";
import "../../style/components/home-partners.css";

const partners = [
  { name: "PAŞA Bank", logo: "/partners/pasha-bank.webp" },
  { name: "JTI", logo: "/partners/jti.webp" },
  { name: "P&G", logo: "/partners/pg.webp" },
  { name: "SOCAR", logo: "/partners/socar.webp" },
  { name: "PAŞA Holding", logo: "/partners/pasha-holding.webp" },
  { name: "McDonald's", logo: "/partners/mcdonalds.webp" },
  { name: "PwC", logo: "/partners/pwc.webp" },
  { name: "TotalEnergies", logo: "/partners/totalenergies.webp" },
];

function HomePartners() {
  const { t } = useLanguage();

  return (
    <section className="home-partners">
      <div className="home-partners-heading">
        <h2>
          {t("homePartners.title")}<span>.</span>
        </h2>
      </div>

      <div className="home-partners-marquee">
        <div className="home-partners-track">
          {[0, 1].map((group) => (
            <div
              className="home-partners-group"
              key={group}
              aria-hidden={group === 1}
            >
              {partners.map((partner) => (
                <div className="home-partner-logo" key={partner.name}>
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