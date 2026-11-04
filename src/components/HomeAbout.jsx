
import React from "react";
import "../style/components/home-about.css";

const About = () => {
  return (
    <section className="about" id="about">

      {/* Image */}
      <div className="about-image">
        <img
          src="/images/about-eco.png"
          alt="EcoHub ekoloji fəaliyyətləri"
        />

        <span className="about-image-label">
          DAHA YAŞIL GƏLƏCƏK ÜÇÜN
        </span>
      </div>

      {/* Content */}
      <div className="about-content">

        <div className="about-text">

          <span className="about-eyebrow">
            ECOHUB HAQQINDA
          </span>

          <h2>Haqqımızda</h2>

          <div className="about-line"></div>

          <p>
            EcoHub dairəvi iqtisadiyyat və dayanıqlılıq
            təşəbbüslərinin inkişafına həsr olunmuş
            qeyri-kommersiya ekoloji platformadır.
          </p>

          <p>
            Təşkilatın fəaliyyəti icmalar üçün suya çıxış
            və su bərpası layihələri, qablaşdırma
            tullantılarının təkrar emalı, tullantıların
            dayanıqlı idarə olunması, ağacəkmə kampaniyaları
            və sahilyanı təmizlik aksiyalarını əhatə edir.
          </p>

          <p>
            Dövlət qurumları, beynəlxalq şirkətlər,
            vətəndaş cəmiyyəti təşkilatları və yerli
            icmalarla əməkdaşlıq çərçivəsində EcoHub
            ESG hədəflərini dəstəkləyən, ekoloji
            maarifləndirməni gücləndirən və Azərbaycanda
            dayanıqlı inkişaf nəticələrinə töhfə verən
            yüksək görünürlüklü icma əsaslı ekoloji
            proqramlar həyata keçirir.
          </p>

          <a href="#activities" className="about-button">
            Fəaliyyət istiqamətlərimiz
            <span>→</span>
          </a>

        </div>
      </div>

    </section>
  );
};

export default About;
