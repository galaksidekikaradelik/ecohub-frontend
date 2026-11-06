
import { useState } from "react";
import { Link } from "react-router-dom";
import { newsData } from "../data/newsData";
import "../style/page/news.css";

const categories = ["Hamısı", "Ekologiya", "Layihələr", "Tədbirlər"];

function News() {
  const [activeCategory, setActiveCategory] = useState("Hamısı");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredNews =
    activeCategory === "Hamısı"
      ? newsData
      : newsData.filter((news) => news.category === activeCategory);

  return (
    <main className="news-page">
      <section className="news-hero">
        <div className="news-hero-overlay"></div>

        <div className="news-hero-content" data-aos="fade-up">
          <h1>Xəbərlər və yeniliklər</h1>
          <p>
            Ekologiya, dayanıqlı inkişaf və həyata keçirdiyimiz layihələrlə
            bağlı ən son yeniliklərdən xəbərdar olun.
          </p>
        </div>
      </section>

      <section className="all-news-section">
        <div className="news-container">
          <div className="section-heading" data-aos="fade-up">
            <h2>Xəbərlər</h2>
          </div>

          <div className="news-filters" data-aos="fade-up">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "news-filter active"
                    : "news-filter"
                }
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(6);
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="news-grid">
            {filteredNews.slice(0, visibleCount).map((news, index) => (
              <article
                className="news-card"
                key={news.id}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
              >
                <div className="news-card-image">
                  <img src={news.image} alt={news.title} loading="lazy" />
                  <span className="news-card-category">
                    {news.category}
                  </span>
                </div>

                <div className="news-card-content">
                  <span className="news-card-date">{news.date}</span>
                  <h3>{news.title}</h3>
                  <p>{news.description}</p>

                  <Link
                    to={`/news/${news.id}`}
                    className="news-card-link"
                  >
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
    </main>
  );
}

export default News;
