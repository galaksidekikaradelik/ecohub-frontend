
import { Link } from "react-router-dom";
import {
  Sprout,
  Lightbulb,
  Recycle,
  TreePine,
  Waves,
  Globe2,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "../hooks/useLanguage";
import "../style/page/about.css";

const activityIcons = [
  Sprout,
  Lightbulb,
  Recycle,
  TreePine,
  Waves,
  Globe2,
  RefreshCw,
];

const teamImages = [
  "/images/team-1.webp",
  "/images/team-2.webp",
  "/images/team-3.webp",
  "/images/team-5.webp",
  "/images/team-6.webp",
  "/images/team-4.webp",
  "/images/team-12.webp",
  "/images/team-7.webp",
  "/images/team-8.webp",
  "/images/team-9.webp",
  "/images/team-10.webp",
  "/images/team-11.webp"
];

const activitySizes = [
  "large",
  "",
  "",
  "",
  "",
  "",
  "wide",
];

function About() {
  const { t } = useLanguage();

  const goals = t("about.goals");
  const activities = t("about.activities");
  const teamMembers = t("about.team");

  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <div className="about-container about-hero-inner">
          <div className="about-hero-content" data-aos="fade-up">
            <h1>
              {t("about.heroTitle")}
              <span>{t("about.heroHighlight")}</span>
            </h1>

            <p>{t("about.heroDescription")}</p>

            <Link to="/projects" className="about-hero-link">
              {t("about.heroButton")}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-who">
        <div className="about-container who-layout">

          <div className="who-heading" data-aos="fade-right">
            <h2>
              {t("about.whoTitle")}
              <span>?</span>
            </h2>

            <div className="who-image">
              <img
                src="/images/about-content.png"
                alt={t("about.whoImageAlt")}
              />
            </div>
          </div>

          <div className="who-description" data-aos="fade-left">
            <span className="who-big-mark">“</span>

            <p>{t("about.whoDescription")}</p>

            <div className="who-bottom-line">
              <span></span>
            </div>
          </div>

        </div>
      </section>

      {/* MISSION */}
      <section className="about-purpose">
        <div className="about-container purpose-layout">

          <div className="purpose-intro" data-aos="fade-right">
            <h2>{t("about.missionTitle")}</h2>

            <p>{t("about.missionDescription")}</p>
          </div>

          <div className="purpose-goals">
            {goals.map((goal, index) => (
              <div
                className="purpose-goal"
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <span className="purpose-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p>{goal}</p>

                <ArrowUpRight
                  className="purpose-arrow"
                  size={20}
                  strokeWidth={1.8}
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="about-work">
        <div className="about-container">

          <div className="work-heading" data-aos="fade-up">
            <div>
              <h2>
                {t("about.activitiesTitle")}
                <span>?</span>
              </h2>
            </div>
          </div>

          <div className="work-grid">
            {activities.map((activity, index) => {
              const ActivityIcon = activityIcons[index];

              return (
                <article
                  className={`work-card ${activitySizes[index] || ""}`}
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={(index % 3) * 100}
                >
                  <div className="work-card-top">
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="work-icon">
                      <ActivityIcon
                        size={27}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <h3>{activity}</h3>

                  <span className="work-card-line"></span>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      
      {/* TEAM */}
      <section className="about-people">
        <div className="about-container">

          <div className="people-heading" data-aos="fade-up">
            <h2>
              {t("about.teamTitle")}
              <span>.</span>
            </h2>
          </div>

          <div className="people-grid">
            {teamMembers.map((member, index) => (
              <article
                className="person-card"
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className={`person-image ${
                  member.name === "Rauf Zeynalov" ? "person-image-large" : ""
                }`}>
                  <img
                    src={teamImages[index]}
                    alt={member.name}
                  />
                </div>

                <div className="person-info">
                    <h3>{member.name}</h3>
                    <p>{member.position}</p>
                  </div>
              </article>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}

export default About;
