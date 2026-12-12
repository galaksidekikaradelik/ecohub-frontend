import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaTiktok,
} from "react-icons/fa";

import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import { getNews } from "../services/newsService";
import { useLanguage } from "../hooks/useLanguage";
import "../style/components/footer.css";

function Footer() {
  const { language, t } = useLanguage();

  const translatedProjects = t("footer.projects");

  const projects = Array.isArray(translatedProjects)
    ? translatedProjects
    : [];

  const [news, setNews] = useState([]);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const response = await getNews();

        const newsList = Array.isArray(response)
          ? response
          : [];

        const parseDate = (date) => {
          if (!date) return 0;

          const parts = String(date).split(".");

          if (parts.length === 3) {
            return new Date(
              `${parts[2]}-${parts[1]}-${parts[0]}`
            ).getTime();
          }

          return new Date(date).getTime() || 0;
        };

        const sortedNews = [...newsList].sort(
          (a, b) => parseDate(b.date) - parseDate(a.date)
        );

        setNews(sortedNews.slice(0, 3));
      } catch (error) {
        console.error("Footer xəbərləri yüklənmədi:", error);
      }
    };

    loadNews();
  }, []);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <Link to="/">
            <img src="/images/ecohub-ag-logo.png" alt="EcoHub" />
          </Link>
        </div>

        <div className="footer-content">
          <div className="footer-column">
            <h3>{t("footer.aboutTitle")}</h3>
            <p>{t("footer.aboutDescription")}</p>

            <Link to="/about" className="footer-link">
              {t("footer.readMore")} <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="footer-column">
            <h3>{t("footer.projectsTitle")}</h3>

            <ul>
              {projects.map((project, index) => (
                <li key={index}>
                  <Link
                    to={`/projects?category=${encodeURIComponent(project)}`}
                  >
                    {project}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>{t("footer.newsTitle")}</h3>

            <ul className="footer-news">
              {news.map((item) => (
                <li key={item.id}>
                  <Link to={`/news/${item.id}`}>
                    {language === "en"
                      ? item.titleEn || item.titleAz
                      : item.titleAz || item.titleEn}
                  </Link>

                  <span>{item.date}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>{t("footer.contactTitle")}</h3>

            <ul className="footer-contact">
              <li>
                <MapPin size={18} />
                <span>{t("footer.address")}</span>
              </li>

              <li>
                <Phone size={18} />
                <a href="tel:+994559944555">
                  055 994 45 55
                </a>
              </li>

              <li>
                <Mail size={18} />
                <a href="mailto:info@ecohub.az">
                  info@ecohub.az
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-socials">
            <a
              href="https://www.facebook.com/EcoHub.az/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/ecohub.az/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a href="mailto:info@ecohub.az" aria-label="Email">
              <Mail />
            </a>

            <a
              href="https://www.youtube.com/channel/UCdKlBkodWtXjjmZCzpwDCIw"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

            <a
              href="https://www.linkedin.com/company/ecohub-azerbaijan/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.tiktok.com/@ecohub.az"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <FaTiktok />
            </a>
          </div>

          <p>
            © {new Date().getFullYear()} EcoHub. {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;