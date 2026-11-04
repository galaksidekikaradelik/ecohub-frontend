
import React from "react";
import "../style/components/home-news.css";

const news = [
  {
    id: 1,
    category: "EKOLOGİYA",
    date: "15.10.2026",
    title: "EcoHub-dan daha yaşıl gələcək naminə yeni təşəbbüs",
    description:
      "Ətraf mühitin qorunması və dayanıqlı inkişaf istiqamətində həyata keçirilən yeni ekoloji təşəbbüslər.",
    image: "/images/news-main.jpg",
  },
  {
    id: 2,
    category: "TƏDBİRLƏR",
    date: "08.10.2026",
    title: "Dayanıqlı inkişaf naminə əməkdaşlıq",
    description:
      "Ekoloji təşəbbüslərin inkişafı üçün tərəfdaşlarla birgə fəaliyyət.",
    image: "/images/news-event.jpg",
  },
  {
    id: 3,
    category: "TƏKRAR EMAL",
    date: "02.10.2026",
    title: "Təkrar emal mədəniyyətinin təşviqi",
    description:
      "Tullantıların düzgün idarə olunması və ekoloji maarifləndirmə.",
    image: "/images/news-recycling.jpg",
  },
];

const HomeNews = () => {
  return (
    <section className="home-news" id="news">
      <div className="home-news-container">

        {/* Header */}
        <div className="home-news-header">
          <div>
            <span className="home-news-eyebrow">
              ECOHUB / MEDIA
            </span>

            <h2>
              Xəbərlər<span>.</span>
            </h2>
          </div>

          <p>
            EcoHub-un fəaliyyəti, layihələri və
            ekoloji təşəbbüsləri haqqında ən son yeniliklər.
          </p>
        </div>

        {/* News Grid */}
        <div className="home-news-grid">

          {/* Main News */}
          <article className="news-main-card">
            <img
              src={news[0].image}
              alt={news[0].title}
              loading="lazy"
            />

            <div className="news-main-overlay">
              <div className="news-meta">
                <span>{news[0].category}</span>
                <span>{news[0].date}</span>
              </div>

              <div className="news-main-content">
                <h3>{news[0].title}</h3>

                <p>{news[0].description}</p>

                <a href="#contact" className="news-link">
                  Daha ətraflı <span>↗</span>
                </a>
              </div>
            </div>
          </article>

          {/* Side News */}
          <div className="news-side-list">
            {news.slice(1).map((item) => (
              <article className="news-side-card" key={item.id}>
                <div className="news-side-image">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>

                <div className="news-side-content">
                  <div className="news-meta">
                    <span>{item.category}</span>
                    <span>{item.date}</span>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <a href="#contact" className="news-link">
                    Daha ətraflı <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

        </div>

        {/* Footer */}
        <div className="home-news-footer">
          <span>Yeniliklərdən xəbərdar olun.</span>

          <a href="/news" className="all-news-button">
            Bütün xəbərlər
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default HomeNews;
