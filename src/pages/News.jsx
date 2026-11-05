import { useState } from "react";
import { Link } from "react-router-dom";
import "../style/page/news.css";

const newsData = [
  {
    id: 1,
    category: "Layihələr",
    title: "EcoHub yeni ağacəkmə layihəsinə start verdi",
    description:
      "Ətraf mühitin qorunması və yaşıllıq sahələrinin genişləndirilməsi məqsədilə yeni ağacəkmə təşəbbüsünə başlanılıb.",
    date: "15 Oktyabr 2026",
    image: "/images/project-trees.jpg",
  },
  {
    id: 2,
    category: "Ekologiya",
    title: "Tullantıların təkrar emalı gələcəyimiz üçün vacibdir",
    description:
      "Tullantıların düzgün çeşidlənməsi və təkrar emalı təbii resursların qorunmasına mühüm töhfə verir.",
    date: "08 Oktyabr 2026",
    image: "/images/project-recycling.jpg",
  },
  {
    id: 3,
    category: "Tədbirlər",
    title: "Təmiz sahillər naminə növbəti ekoloji aksiya",
    description:
      "Könüllülərin iştirakı ilə sahil ərazilərində təmizlik aksiyası təşkil olunub.",
    date: "02 Oktyabr 2026",
    image: "/images/project-cleanup.jpg",
  },
  {
    id: 4,
    category: "Layihələr",
    title: "Su ehtiyatlarının qorunması istiqamətində yeni addımlar",
    description:
      "Su ehtiyatlarının səmərəli istifadəsi və qorunması üçün yeni təşəbbüslər həyata keçirilir.",
    date: "25 Sentyabr 2026",
    image: "/images/project-water.jpg",
  },
  {
    id: 5,
    category: "Ekologiya",
    title: "Daha yaşıl şəhərlər üçün birlikdə çalışaq",
    description:
      "Şəhər mühitində yaşıllıqların artırılması daha sağlam və dayanıqlı gələcəyin əsas şərtlərindəndir.",
    date: "18 Sentyabr 2026",
    image: "/images/project-trees.jpg",
  },
  {
    id: 6,
    category: "Tədbirlər",
    title: "Gənclər ekoloji maarifləndirmə tədbirində bir araya gəldi",
    description:
      "Gənclərin ekoloji biliklərinin artırılması məqsədilə maarifləndirici görüş keçirilib.",
    date: "10 Sentyabr 2026",
    image: "/images/project-cleanup.jpg",
  },
];

const categories = ["Hamısı", "Ekologiya", "Layihələr", "Tədbirlər"];

function News() {
  const [activeCategory, setActiveCategory] = useState("Hamısı");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredNews =
    activeCategory === "Hamısı"
      ? newsData
      : newsData.filter((news) => news.category === activeCategory);

  const featuredNews = newsData[0];

  return (
    <main className="news-page">
      {/* HERO */}
      <section className="news-hero">
        <div className="news-hero-overlay"></div>

        <div className="news-hero-content" data-aos="fade-up">
          <span className="news-hero-label">ECOHUB • XƏBƏRLƏR</span>

          <h1>Xəbərlər və yeniliklər</h1>

          <p>
            Ekologiya, dayanıqlı inkişaf və həyata keçirdiyimiz layihələrlə
            bağlı ən son yeniliklərdən xəbərdar olun.
          </p>
        </div>
      </section>

      {/* FEATURED NEWS */}
      <section className="featured-news-section">
        <div className="news-container">
          <div className="section-heading" data-aos="fade-up">
            <span className="section-subtitle">GÜNDƏMDƏ</span>
            <h2>Seçilmiş xəbər</h2>
            <p>Ən son yeniliklərimizlə tanış olun.</p>
          </div>

          <article className="featured-news" data-aos="fade-up">
            <div className="featured-news-image">
              <img src={featuredNews.image} alt={featuredNews.title} />
            </div>

            <div className="featured-news-content">
              <span className="news-category">
                {featuredNews.category}
              </span>

              <span className="news-date">{featuredNews.date}</span>

              <h3>{featuredNews.title}</h3>

              <p>{featuredNews.description}</p>

              <Link to="/news" className="news-read-button">
                Ətraflı oxu
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* ALL NEWS */}
      <section className="all-news-section">
        <div className="news-container">
          <div className="section-heading" data-aos="fade-up">
            <span className="section-subtitle">BİZİ İZLƏYİN</span>
            <h2>Bütün xəbərlər</h2>
            <p>EcoHub-un fəaliyyəti və ekoloji yeniliklər.</p>
          </div>

          {/* FILTERS */}
          <div className="news-filters" data-aos="fade-up">
            {categories.map((category) => (
              <button
                key={category}
                className={`news-filter ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(6);
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* NEWS GRID */}
          <div className="news-grid">
            {filteredNews.slice(0, visibleCount).map((news, index) => (
              <article
                className="news-card"
                key={news.id}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
              >
                <div className="news-card-image">
                  <img src={news.image} alt={news.title} />

                  <span className="news-card-category">
                    {news.category}
                  </span>
                </div>

                <div className="news-card-content">
                  <span className="news-card-date">{news.date}</span>

                  <h3>{news.title}</h3>

                  <p>{news.description}</p>

                  <Link to="/news" className="news-card-link">
                    Ətraflı oxu
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {visibleCount < filteredNews.length && (
            <div className="news-load-more">
              <button
                onClick={() => setVisibleCount((prev) => prev + 3)}
              >
                Daha çox göstər
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="news-cta">
        <div className="news-cta-content" data-aos="fade-up">
          <span>GƏLƏCƏYİ BİRLİKDƏ QORUYAQ</span>

          <h2>
            Dəyişiklik səninlə başlayır.
            <br />
            Bizə qoşul!
          </h2>

          <p>
            Daha yaşıl və dayanıqlı gələcək üçün EcoHub ilə birlikdə hərəkət et.
          </p>

          <Link to="/contact" className="news-cta-button">
            Bizimlə əlaqə
          </Link>
        </div>
      </section>
    </main>
  );
}

export default News;