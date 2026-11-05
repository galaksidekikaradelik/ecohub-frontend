import React from "react";
import "../../style/components/home-about.css";

const About = () => {
  return (
    <section className="about" id="about">

      {/* Image */}
      <div
        className="about-image"
        data-aos="fade-right"
      >
        <img
          src="/images/about-eco.png"
          alt="EcoHub ekoloji fəaliyyətləri"
        />
      </div>

      {/* Content */}
      <div
        className="about-content"
        data-aos="fade-left"
        data-aos-delay="150"
      >
        <div className="about-text">

          <h2 data-aos="fade-up">
            Haqqımızda
          </h2>

          <div
            className="about-line"
            data-aos="fade-right"
            data-aos-delay="100"
          ></div>

          <p data-aos="fade-up" data-aos-delay="150">
            EcoHub dairəvi iqtisadiyyat və dayanıqlılıq
            təşəbbüslərinin inkişafına həsr olunmuş
            qeyri-kommersiya ekoloji platformadır.
          </p>

          <p data-aos="fade-up" data-aos-delay="250">
            Təşkilatın fəaliyyəti icmalar üçün suya çıxış
            və su bərpası layihələri, qablaşdırma
            tullantılarının təkrar emalı, tullantıların
            dayanıqlı idarə olunması, ağacəkmə kampaniyaları
            və sahilyanı təmizlik aksiyalarını əhatə edir.
          </p>

          <p data-aos="fade-up" data-aos-delay="350">
            Dövlət qurumları, beynəlxalq şirkətlər,
            vətəndaş cəmiyyəti təşkilatları və yerli
            icmalarla əməkdaşlıq çərçivəsində EcoHub
            ESG hədəflərini dəstəkləyən, ekoloji
            maarifləndirməni gücləndirən və Azərbaycanda
            dayanıqlı inkişaf nəticələrinə töhfə verən
            yüksək görünürlüklü icma əsaslı ekoloji
            proqramlar həyata keçirir.
          </p>

          <a
            href="#activities"
            className="about-button"
            data-aos="fade-up"
            data-aos-delay="450"
          >
            Fəaliyyət istiqamətlərimiz
            <span>→</span>
          </a>

        </div>
      </div>

    </section>
  );
};

export default About;