
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getNews } from "../../services/newsService";
import { useLanguage } from "../../hooks/useLanguage";
import "../../style/components/home-news.css";

const HomeNews = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { language, t } = useLanguage();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await getNews();

        const newsList = Array.isArray(response)
          ? response
          : response?.data ?? [];

        setNews(newsList.slice(0, 3));
      } catch (err) {
        console.error("Xəbərlər yüklənərkən xəta:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const getTitle = (item) => {
    return language === "en"
      ? item.titleEn || item.titleAz || ""
      : item.titleAz || item.titleEn || "";
  };

  const getDescription = (item) => {
    return language === "en"
      ? item.descriptionEn || item.descriptionAz || ""
      : item.descriptionAz || item.descriptionEn || "";
  };

  return (
    <section className="home-news" id="news">
      <div className="home-news-container">
        <div className="home-news-header" data-aos="fade-up">
          <div>
            <h2>
              {t("homeNews.title")}
              <span>.</span>
            </h2>
          </div>
        </div>

        {loading && (
          <div className="home-news-message">
            {t("homeNews.loading")}
          </div>
        )}

        {!loading && error && (
          <div className="home-news-message">
            {t("homeNews.error")}
          </div>
        )}

        {!loading && !error && news.length === 0 && (
          <div className="home-news-message">
            {t("homeNews.empty")}
          </div>
        )}

        {!loading && !error && news.length > 0 && (
          <>
            <div className="home-news-grid">
              <article className="news-main-card" data-aos="fade-right">
                <img
                  src={news[0].image}
                  alt={getTitle(news[0])}
                  loading="lazy"
                />

                <div className="news-main-overlay">
                  <div className="news-meta">
                    <span>{news[0].date}</span>
                  </div>

                  <div className="news-main-content">
                    <h3>{getTitle(news[0])}</h3>
                    <p>{getDescription(news[0])}</p>

                    <Link to={`/news/${news[0].id}`} className="news-link">
                      {t("homeNews.readMore")}
                      <span>↗</span>
                    </Link>
                  </div>
                </div>
              </article>

              <div className="news-side-list">
                {news.slice(1).map((item, index) => (
                  <article
                    className="news-side-card"
                    key={item.id}
                    data-aos="fade-left"
                    data-aos-delay={index * 150}
                  >
                    <div className="news-side-image">
                      <img
                        src={item.image}
                        alt={getTitle(item)}
                        loading="lazy"
                      />
                    </div>

                    <div className="news-side-content">
                      <div className="news-meta">
                        <span>{item.date}</span>
                      </div>

                      <h3>{getTitle(item)}</h3>
                      <p>{getDescription(item)}</p>

                      <Link
                        to={`/news/${item.id}`}
                        className="news-link"
                      >
                        {t("homeNews.readMore")}
                        <span>↗</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div
              className="home-news-footer"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <Link to="/news" className="all-news-button">
                {t("homeNews.allNews")}
                <span>→</span>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default HomeNews;
