
import React from "react";
import { Link } from "react-router-dom";
import { newsData } from "../../data/newsData";
import "../../style/components/home-news.css";

const HomeNews = () => {
  const news = newsData.slice(0, 3);

  return (
    <section className="home-news" id="news">
      <div className="home-news-container">
        <div className="home-news-header" data-aos="fade-up">
          <div>
            <h2>
              Xəbərlər<span>.</span>
            </h2>
          </div>
        </div>

        <div className="home-news-grid">
          <article className="news-main-card" data-aos="fade-right">
            <img src={news[0].image} alt={news[0].title} loading="lazy" />

            <div className="news-main-overlay">
              <div className="news-meta">
                <span>{news[0].date}</span>
              </div>

              <div className="news-main-content">
                <h3>{news[0].title}</h3>
                <p>{news[0].description}</p>

                <Link to={`/news/${news[0].id}`} className="news-link">
                  Daha ətraflı <span>↗</span>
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
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>

                <div className="news-side-content">
                  <div className="news-meta">
                    <span>{item.date}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <Link to={`/news/${item.id}`} className="news-link">
                    Daha ətraflı <span>↗</span>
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
            Bütün xəbərlər <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeNews;
