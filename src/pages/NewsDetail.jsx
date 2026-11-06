
import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { newsData } from "../data/newsData";
import "../style/page/news-detail.css";

function NewsDetail() {
  const { id } = useParams();

  const news = newsData.find((item) => item.id === Number(id));

  if (!news) {
    return <Navigate to="/news" replace />;
  }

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
            ← Bütün xəbərlər
          </Link>

          <span className="news-detail-category">{news.category}</span>

          <h1>{news.title}</h1>

          <span className="news-detail-date">{news.date}</span>
        </div>
      </section>

      <section className="news-detail-content">
        <div className="news-detail-container">
          <img
            className="news-detail-image"
            src={news.image}
            alt={news.title}
          />

          <div className="news-detail-text">
            <span className="news-detail-label">XƏBƏR HAQQINDA</span>

            <h2>{news.title}</h2>

            <p className="news-detail-description">
              {news.description}
            </p>

            {news.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <Link to="/news" className="news-detail-all">
            <span>←</span> Bütün xəbərlərə qayıt
          </Link>
        </div>
      </section>
    </main>
  );
}

export default NewsDetail;
