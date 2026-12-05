
import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { getNewsById } from "../services/newsService";
import { useLanguage } from "../hooks/useLanguage";
import "../style/page/news-detail.css";

function NewsDetail() {
  const { id } = useParams();
  const { language, t } = useLanguage();

  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await getNewsById(id);
        setNews(response);
      } catch (err) {
        console.error("Xəbərin detalları yüklənmədi:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, [id]);

  if (loading) {
    return (
      <main className="news-detail-page">
        <div className="news-detail-container">
          <p>{t("newsDetail.loading")}</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="news-detail-page">
        <div className="news-detail-container">
          <p>{t("newsDetail.error")}</p>
          <Link to="/news" className="news-detail-all">
            ← {t("newsDetail.back")}
          </Link>
        </div>
      </main>
    );
  }

  if (!news) {
    return <Navigate to="/news" replace />;
  }

  const title =
    language === "en"
      ? news.titleEn || news.titleAz || ""
      : news.titleAz || news.titleEn || "";

  const description =
    language === "en"
      ? news.descriptionEn || news.descriptionAz || ""
      : news.descriptionAz || news.descriptionEn || "";

  const content =
    language === "en"
      ? news.contentEn || news.contentAz || ""
      : news.contentAz || news.contentEn || "";

  const contentParagraphs = content
    ? content
        .split(/\n+/)
        .filter((paragraph) => paragraph.trim() !== "")
    : [];

  return (
    <main className="news-detail-page">
      <section
        className="news-detail-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,35,16,.72), rgba(0,35,16,.72)), url("${news.image}")`,
        }}
      >
        <div className="news-detail-hero-content">
          <Link to="/news" className="news-detail-back">
            ← {t("newsDetail.back")}
          </Link>

          <span className="news-detail-category">
            {news.category}
          </span>

          <h1>{title}</h1>

          <span className="news-detail-date">
            {news.date}
          </span>
        </div>
      </section>

      <section className="news-detail-content">
        <div className="news-detail-container">
          {news.image && (
            <img
              className="news-detail-image"
              src={news.image}
              alt={title || t("newsDetail.imageAlt")}
            />
          )}

          <div className="news-detail-text">
            <span className="news-detail-label">
              {t("newsDetail.aboutLabel")}
            </span>

            <h2>{title}</h2>

            {description && (
              <p className="news-detail-description">
                {description}
              </p>
            )}

            {contentParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <Link to="/news" className="news-detail-all">
            <span>←</span> {t("newsDetail.back")}
          </Link>
        </div>
      </section>
    </main>
  );
}

export default NewsDetail;
