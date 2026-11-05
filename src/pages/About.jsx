
import React from "react";
import "../style/page/about.css";

const values = [
  {
    number: "01",
    icon: "🌱",
    title: "Davamlılıq",
    text: "Təbii resurslardan məsuliyyətli istifadə və gələcək nəsillər üçün sağlam ətraf mühitin qorunması.",
  },
  {
    number: "02",
    icon: "🤝",
    title: "Əməkdaşlıq",
    text: "Dövlət, özəl sektor və icmalarla birlikdə ekoloji dəyişikliklərə nail olmaq.",
  },
  {
    number: "03",
    icon: "♻️",
    title: "Məsuliyyət",
    text: "Tullantıların azaldılması, təkrar emal və ekoloji şüurun təşviqi.",
  },
  {
    number: "04",
    icon: "🌍",
    title: "İnnovasiya",
    text: "Ekoloji problemlərə müasir, yaradıcı və effektiv həllər təqdim etmək.",
  },
];

const activities = [
  {
    number: "01",
    title: "Ağacəkmə və yaşıllaşdırma",
    text: "Yaşıllıq sahələrinin artırılması və təbii ekosistemlərin qorunması.",
    image: "/images/project-trees.jpg",
  },
  {
    number: "02",
    title: "Təkrar emal",
    text: "Qablaşdırma tullantılarının toplanması və təkrar emal mədəniyyətinin inkişafı.",
    image: "/images/project-recycling.jpg",
  },
  {
    number: "03",
    title: "Su resursları",
    text: "İcmaların suya çıxış imkanlarının yaxşılaşdırılması və su ehtiyatlarının bərpası.",
    image: "/images/project-water.jpg",
  },
  {
    number: "04",
    title: "Ekoloji aksiyalar",
    text: "Sahil ərazilərinin təmizlənməsi və ekoloji maarifləndirmə.",
    image: "/images/project-cleanup.jpg",
  },
];

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">
          <span data-aos="fade-up">ECOHUB / HAQQIMIZDA</span>

          <h1 data-aos="fade-up" data-aos-delay="100">
            Daha yaxşı ətraf mühit,
            <br />
            <em>daha yaxşı gələcək.</em>
          </h1>

          <p data-aos="fade-up" data-aos-delay="200">
            Biz təbiəti qorumaq, resurslardan səmərəli
            istifadəni təşviq etmək və dayanıqlı gələcək
            qurmaq üçün fəaliyyət göstəririk.
          </p>

          <a href="#who-we-are" className="about-hero-button"
            data-aos="fade-up" data-aos-delay="300">
            Bizi daha yaxından tanıyın
            <span>↓</span>
          </a>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-intro" id="who-we-are">
        <div className="about-intro-image" data-aos="fade-right">
          <img
            src="/images/about-eco.png"
            alt="EcoHub ekoloji fəaliyyətləri"
          />

          <div className="about-image-label">
            <span>🌿</span>
            <div>
              <strong>EcoHub</strong>
              <small>Dayanıqlı gələcək üçün</small>
            </div>
          </div>
        </div>

        <div className="about-intro-content" data-aos="fade-left">
          <span className="about-eyebrow">BİZ KİMİK?</span>

          <h2>
            Dəyişiklik
            <br />
            <span>bu gündən başlayır.</span>
          </h2>

          <p>
            EcoHub dairəvi iqtisadiyyat və dayanıqlılıq
            təşəbbüslərinin inkişafına həsr olunmuş
            qeyri-kommersiya ekoloji platformadır.
          </p>

          <p>
            Fəaliyyətimiz suya çıxış və su bərpası,
            qablaşdırma tullantılarının təkrar emalı,
            tullantıların dayanıqlı idarə olunması,
            ağacəkmə kampaniyaları və sahilyanı
            təmizlik aksiyalarını əhatə edir.
          </p>

          <p>
            Müxtəlif tərəfdaşlarla əməkdaşlıq edərək
            ekoloji maarifləndirməni gücləndirir və
            Azərbaycanda dayanıqlı inkişafı dəstəkləyirik.
          </p>

          <a href="/projects" className="about-primary-button">
            Layihələrimizlə tanış olun <span>↗</span>
          </a>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-purpose">
        <div className="about-purpose-heading" data-aos="fade-up">
          <span className="about-eyebrow">MƏQSƏDİMİZ</span>
          <h2>Bu gün atılan addımlar, sabahın gələcəyidir.</h2>
        </div>

        <div className="about-purpose-grid">
          <article className="purpose-card mission-card"
            data-aos="fade-up">
            <span className="purpose-icon">🌱</span>
            <span className="purpose-label">01 / MİSSİYAMIZ</span>
            <h3>Ekoloji dəyişikliklərə töhfə vermək.</h3>
            <p>
              Ekoloji təşəbbüslər vasitəsilə təbii
              resursları qorumaq, icmaların həyat
              keyfiyyətini yaxşılaşdırmaq və məsuliyyətli
              istehlak mədəniyyətini inkişaf etdirmək.
            </p>
          </article>

          <article className="purpose-card vision-card"
            data-aos="fade-up" data-aos-delay="150">
            <span className="purpose-icon">🌍</span>
            <span className="purpose-label">02 / VİZYONUMUZ</span>
            <h3>Dayanıqlı və yaşıl Azərbaycan.</h3>
            <p>
              Təbiətlə harmoniyada yaşayan, resurslardan
              səmərəli istifadə edən və ekoloji
              məsuliyyəti həyat tərzinə çevirən
              cəmiyyətin formalaşmasına dəstək olmaq.
            </p>
          </article>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="about-values-heading" data-aos="fade-up">
          <span className="about-eyebrow">BİZİM DƏYƏRLƏRİMİZ</span>
          <h2>Fəaliyyətimizin təməlində nə dayanır?</h2>
          <p>
            Hər təşəbbüsümüzü istiqamətləndirən
            əsas prinsiplərimiz.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value, index) => (
            <article className="value-card"
              key={value.number}
              data-aos="fade-up"
              data-aos-delay={index * 100}>
              <div className="value-card-top">
                <span className="value-icon">{value.icon}</span>
                <span className="value-number">{value.number}</span>
              </div>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="about-activities">
        <div className="about-activities-heading" data-aos="fade-up">
          <span className="about-eyebrow">FƏALİYYƏT İSTİQAMƏTLƏRİMİZ</span>
          <h2>Gələcək üçün gördüyümüz işlər.</h2>
          <p>
            Ətraf mühitin qorunması üçün həyata
            keçirdiyimiz əsas təşəbbüslər.
          </p>
        </div>

        <div className="about-activities-grid">
          {activities.map((activity, index) => (
            <article className="activity-card"
              key={activity.number}
              data-aos="fade-up"
              data-aos-delay={index * 100}>
              <div className="activity-image">
                <img src={activity.image} alt={activity.title}
                  loading="lazy" />
                <span>{activity.number}</span>
              </div>
              <div className="activity-content">
                <h3>{activity.title}</h3>
                <p>{activity.text}</p>
                <a href="/projects">Layihələrə bax <span>↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta" data-aos="fade-up">
        <div className="about-cta-content">
          <span>BİRLİKDƏ DƏYİŞƏ BİLƏRİK</span>
          <h2>
            Daha yaşıl gələcəyin
            <br />
            bir hissəsi olun.
          </h2>
          <p>
            Ekoloji təşəbbüslərimizə qoşulun və
            dayanıqlı gələcəyin qurulmasına dəstək verin.
          </p>
          <a href="/contact" className="about-cta-button">
            Bizə qoşulun <span>↗</span>
          </a>
        </div>
      </section>

    </main>
  );
}

export default About;
