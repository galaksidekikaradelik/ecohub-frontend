import { useLanguage } from "../../hooks/useLanguage";
import "../../style/components/home-partners.css";

const partners = [
  { name: "Azərbaycan Respublikası Ekologiya və Təbii Sərvətlər Nazirliyi", logo: "/partners/ekologiya.webp" },
  { name: "Coca Cola", logo: "/partners/cola.webp" },
  { name: "Unep", logo: "/partners/unep.webp" },
  { name: "Carlsberg", logo: "/partners/carlsberg.webp" },
  { name: "P&G", logo: "/partners/pg.webp" },
  { name: "Socar", logo: "/partners/socar.webp" },
  { name: "Pasha Holding", logo: "/partners/pasah.webp" },
  { name: "Pasha Bank", logo: "/partners/pasab.webp" },
  { name: "Bakcell", logo: "/partners/bakcell.webp" },
  { name: "Mc Donalds", logo: "/partners/mc.webp" },
  { name: "JTI", logo: "/partners/jti.webp" },
  { name: "Trendyol", logo: "/partners/trendyol.webp" },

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