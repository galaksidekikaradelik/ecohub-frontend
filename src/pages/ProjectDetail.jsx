
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "../style/page/project-detail.css";
import { getProjectById } from "../services/projectService";
import { useLanguage } from "../hooks/useLanguage";

function ProjectDetail() {
  const { id } = useParams();
  const { language, t } = useLanguage();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    const loadProject = async () => {
      try {
        setLoading(true);
        setError(false);

        const data = await getProjectById(id);

        if (active) {
          setProject(data);
        }
      } catch (err) {
        console.error("Layihə detalları yüklənmədi:", err);

        if (active) {
          setError(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProject();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="project-detail-page">
        <p className="projects-empty">
          {t("projectDetail.loading")}
        </p>
      </main>
    );
  }

  if (error || !project) {
    return (
      <main className="project-detail-page">
        <div className="project-detail-content">
          <div className="project-detail-main">
            <h2>
              {error
                ? t("projectDetail.error")
                : t("projectDetail.notFound")}
            </h2>

            <Link to="/projects" className="project-back-link">
              ← {t("projectDetail.back")}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const getLocalizedValue = (azValue, enValue, fallback = "") => {
    if (language === "en") {
      return enValue || azValue || fallback;
    }

    return azValue || enValue || fallback;
  };

  const category =
    typeof project.category === "object"
      ? getLocalizedValue(
          project.category?.nameAz || project.category?.name,
          project.category?.nameEn
        )
      : getLocalizedValue(
          project.categoryAz || project.category,
          project.categoryEn
        );

  const title = getLocalizedValue(
    project.titleAz || project.title,
    project.titleEn
  );

  const subtitle = getLocalizedValue(
    project.subtitleAz || project.subtitle,
    project.subtitleEn
  );

  const description = getLocalizedValue(
    project.descriptionAz || project.description,
    project.descriptionEn
  );

  const mission = getLocalizedValue(
    project.missionAz || project.mission,
    project.missionEn
  );

  const activities = getLocalizedValue(
    project.activitiesAz || project.activities,
    project.activitiesEn,
    []
  );

  const activityList = Array.isArray(activities)
    ? activities
    : [];

  return (
    <main className="project-detail-page">
      <section
        className="project-detail-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,35,16,.72), rgba(0,35,16,.72)), url("${project.image || ""}")`,
        }}
      >
        <div className="project-detail-hero-content">
          <Link to="/projects" className="project-back-link">
            ← {t("projectDetail.back")}
          </Link>

          <span className="project-detail-category">
            {category}
          </span>

          <h1>{title}</h1>

          <p>{subtitle}</p>
        </div>
      </section>

      <section className="project-detail-content">
        <div className="project-detail-main" data-aos="fade-up">
          <span className="project-detail-label">
            {t("projectDetail.aboutLabel")}
          </span>

          <h2>{t("projectDetail.introTitle")}</h2>

          <p>{description}</p>

          <div className="project-detail-mission">
            <h3>{t("projectDetail.missionTitle")}</h3>
            <p>{mission}</p>
          </div>
        </div>

        <aside className="project-detail-sidebar" data-aos="fade-left">
          <h3>{t("projectDetail.activitiesTitle")}</h3>

          <ul>
            {activityList.map((activity, index) => (
              <li key={index}>
                <span>✓</span>
                {activity}
              </li>
            ))}
          </ul>

          <Link to="/contact" className="project-contact-link">
            {t("projectDetail.contact")}
            <span>↗</span>
          </Link>
        </aside>
      </section>

      {project.image && (
        <section
          className="project-detail-image-section"
          data-aos="fade-up"
        >
          <img
            src={project.image}
            alt={title || t("projectDetail.imageAlt")}
          />
        </section>
      )}

      <section className="project-detail-bottom" data-aos="fade-up">
        <h2>{t("projectDetail.bottomTitle")}</h2>

        <p>{t("projectDetail.bottomDescription")}</p>

        <Link to="/contact">
          {t("projectDetail.bottomButton")} <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default ProjectDetail;
