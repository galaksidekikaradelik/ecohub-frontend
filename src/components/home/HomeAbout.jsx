
import { Link } from "react-router-dom";
import { useLanguage } from "../../hooks/useLanguage";
import "../../style/components/home-about.css";

const About = () => {
  const { t } = useLanguage();

  return (
    <section className="about" id="about">
      <div
        className="about-image"
        data-aos="fade-right"
      >
        <img
          src="/images/home2-hero.webp"
          alt={t("homeAbout.imageAlt")}
        />
      </div>

      <div
        className="about-content"
        data-aos="fade-left"
        data-aos-delay="150"
      >
        <div className="about-text">
          <h2 data-aos="fade-up">
            {t("homeAbout.title")}
          </h2>

          <div
            className="about-line"
            data-aos="fade-right"
            data-aos-delay="100"
          ></div>

          <p data-aos="fade-up" data-aos-delay="150">
            {t("homeAbout.paragraph1")}
          </p>

          <p data-aos="fade-up" data-aos-delay="250">
            {t("homeAbout.paragraph2")}
          </p>

          <p data-aos="fade-up" data-aos-delay="350">
            {t("homeAbout.paragraph3")}
          </p>

          <Link
            to="/about"
            className="about-button"
            data-aos="fade-up"
            data-aos-delay="450"
          >
            {t("homeAbout.button")}
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
