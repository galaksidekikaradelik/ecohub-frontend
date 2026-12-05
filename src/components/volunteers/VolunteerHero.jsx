
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";

function VolunteerHero() {
  const { t } = useLanguage();

  return (
    <section className="vol-hero">
      <div
        className="vol-hero-content"
        data-aos="fade-up"
      >
        <h1>
          {t("volunteerHero.title1")}
          <br />
          <span>{t("volunteerHero.title2")}</span>
        </h1>

        <p>
          {t("volunteerHero.description")}
        </p>

        <a
          href="#volunteer-form"
          className="vol-hero-button"
        >
          {t("volunteerHero.button")}
          <ArrowRight size={19} />
        </a>
      </div>
    </section>
  );
}

export default VolunteerHero;