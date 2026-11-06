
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

import "../style/components/footer.css";

const projects = [
  "COP29",
  "Ağacəkmə aksiyaları",
  "Dayanıqlı su təşəbbüsləri",
  "Ekoloji təşəbbüslər",
  "Maarifləndirmə",
  "Təmizlik aksiyaları",
  "Tullantıların idarə olunması",
];

const news = [
  {
    title: "EcoHub-un ekoloji təşəbbüsləri davam edir",
    date: "21/05/2026",
  },
  {
    title: "Ətraf mühitin qorunması istiqamətində yeni layihə",
    date: "31/12/2025",
  },
  {
    title: "EcoHub könüllülərinin iştirakı ilə tədbir keçirildi",
    date: "08/10/2025",
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-logo">
          <a href="/">
            <img src="/images/ecohub-logo-white.webp" alt="EcoHub" />
          </a>
        </div>

        <div className="footer-content">

          <div className="footer-column">
            <h3>Haqqımızda</h3>
            <p>
              EcoHub dairəvi iqtisadiyyat və dayanıqlılıq
              təşəbbüslərinin inkişafına həsr olunmuş
              qeyri-kommersiya ekoloji platformadır.
            </p>
            <a href="/about" className="footer-link">
              Daha ətraflı <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="footer-column">
            <h3>Layihələrimiz</h3>
            <ul>
              {projects.map((project, index) => (
                <li key={index}>
                  <a href="/projects">{project}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>Xəbərlər</h3>
            <ul className="footer-news">
              {news.map((item, index) => (
                <li key={index}>
                  <a href="/news">{item.title}</a>
                  <span>{item.date}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>Əlaqə</h3>

            <ul className="footer-contact">
              <li>
                <MapPin size={18} />
                <span>Bakı, Azərbaycan</span>
              </li>

              <li>
                <Phone size={18} />
                <a href="tel:+994559944555">055 994 45 55</a>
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
              aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a 
              href="https://www.instagram.com/ecohub.az/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram">
              <FaInstagram />
            </a>

            <a 
              href="mailto:info@ecohub.az" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Email">
              <Mail />
            </a>

            <a 
              href="https://www.youtube.com/channel/UCdKlBkodWtXjjmZCzpwDCIw" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="YouTube">
              <FaYoutube />
            </a>

            <a 
              href="https://www.linkedin.com/company/ecohub-azerbaijan/" 
              rel="noopener noreferrer"
              target="_blank" 
              aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

            <a 
              href="https://www.tiktok.com/@ecohub.az" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="TikTok">
              <FaTiktok />
            </a>
          </div>

          <p>
            © {new Date().getFullYear()} EcoHub. Bütün hüquqlar qorunur.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
