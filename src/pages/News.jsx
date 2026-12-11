
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getNews, getNewsCategories } from "../services/newsService";
import { useLanguage } from "../hooks/useLanguage";
import "../style/page/news.css";

function News() {
  const { language, t } = useLanguage();

  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);

  const [newsData, setNewsData] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        setError(false);

        const [newsResponse, categoriesResponse] = await Promise.all([
          getNews(),
          getNewsCategories(),
        ]);

        setNewsData(Array.isArray(newsResponse) ? newsResponse : []);

        const categoryList = Array.isArray(categoriesResponse)
          ? categoriesResponse
          : [];

        setCategories(
          categoryList.filter((category) => category !== "Hamısı")
        );
      } catch (err) {
        console.error("Xəbərlər yüklənmədi:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

    const sortedNews = [...newsData].sort((a, b) => {
    const parseDate = (date) => {
      if (!date) return 0;

      // dd.MM.yyyy formatını dəstəkləyir
      const parts = date.split(".");

      if (parts.length === 3) {
        return new Date(
          `${parts[2]}-${parts[1]}-${parts[0]}`
        ).getTime();
      }

      return new Date(date).getTime();
    };

    return parseDate(b.date) - parseDate(a.date);
  });

  const filteredNews =
    activeCategory === "all"
      ? sortedNews
      : sortedNews.filter(
          (news) => news.category === activeCategory
        );

  const getNewsTitle = (news) => {
    if (language === "en") {
      return news.titleEn || news.titleAz || "";
    }

    return news.titleAz || news.titleEn || "";
  };

  const getNewsDescription = (news) => {
    if (language === "en") {
      return news.descriptionEn || news.descriptionAz || "";
    }

    return news.descriptionAz || news.descriptionEn || "";
  };

  return (
    <main className="news-page">
      <section className="news-hero">
        <div className="news-hero-overlay"></div>

        <div className="news-hero-content" data-aos="fade-up">
          <h1>{t("newsPage.heroTitle")}</h1>
          <p>{t("newsPage.heroDescription")}</p>
        </div>
      </section>

      <section className="all-news-section">
        <div className="news-container">
          <div className="section-heading" data-aos="fade-up">
            <h2>{t("newsPage.sectionTitle")}</h2>
          </div>

          {!loading && !error && (
            <div className="news-filters" data-aos="fade-up">
              <button
                className={
                  activeCategory === "all"
                    ? "news-filter active"
                    : "news-filter"
                }
                onClick={() => {
                  setActiveCategory("all");
                  setVisibleCount(6);
                }}
              >
                {t("newsPage.allCategories")}
              </button>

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
          )}

          {loading ? (
            <div className="news-empty">
              {t("newsPage.loading")}
            </div>
          ) : error ? (
            <div className="news-empty">
              {t("newsPage.error")}
            </div>
          ) : (
            <>
              <div className="news-grid">
                {filteredNews.slice(0, visibleCount).map((news, index) => {
                  const title = getNewsTitle(news);
                  const description = getNewsDescription(news);

                  return (
                    <article
                      className="news-card"
                      key={news.id}
                      data-aos="fade-up"
                      data-aos-delay={(index % 3) * 100}
                    >
                      <div className="news-card-image">
                        <img
                          src={news.image}
                          alt={title || t("newsPage.imageAlt")}
                          loading="lazy"
                        />

                        <span className="news-card-category">
                          {news.category}
                        </span>
                      </div>

                      <div className="news-card-content">
                        <span className="news-card-date">
                          {news.date}
                        </span>

                        <h3>{title}</h3>

                        <p>{description}</p>

                        <Link
                          to={`/news/${news.id}`}
                          className="news-card-link"
                        >
                          {t("newsPage.readMore")}
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {filteredNews.length === 0 && (
                <div className="news-empty">
                  {t("newsPage.emptyCategory")}
                </div>
              )}

              {visibleCount < filteredNews.length && (
                <div className="news-load-more">
                  <button
                    onClick={() =>
                      setVisibleCount((prev) => prev + 3)
                    }
                  >
                    {t("newsPage.loadMore")}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default News;