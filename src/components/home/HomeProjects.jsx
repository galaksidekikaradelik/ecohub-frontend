import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getProjects } from "../../services/projectService";
import { useLanguage } from "../../hooks/useLanguage";
import "../../style/components/projects.css";

const Projects = () => {
  const sliderRef = useRef(null);
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProjects();

        setProjects(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Layihələr yüklənərkən xəta:", err);
        setError("error");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;

    const card = sliderRef.current.querySelector(".project-card");
    if (!card) return;

    const gap = 32;
    const distance = card.offsetWidth + gap;

    sliderRef.current.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  const getProjectTitle = (project) => {
    if (language === "en") {
      return project.titleEn || project.titleAz || project.title;
    }

    return project.titleAz || project.title || project.titleEn;
  };

  const getProjectDescription = (project) => {
    if (language === "en") {
      return project.descriptionEn || project.descriptionAz || project.description;
    }

    return project.descriptionAz || project.description || project.descriptionEn;
  };

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <div className="projects-header" data-aos="fade-up">
          <div>
            <h2>
              {t("projects.title")}<span>.</span>
            </h2>
          </div>
        </div>

        {loading && (
          <div className="projects-message">
            {t("projects.loading")}
          </div>
        )}

        {!loading && error && (
          <div className="projects-message">
            {t("projects.error")}
          </div>
        )}

        {!loading && !error && projects.length === 0 && (
          <div className="projects-message">
            {t("projects.empty")}
          </div>
        )}

        {!loading && !error && projects.length > 0 && (
          <>
            <div className="projects-slider" ref={sliderRef}>
              {projects.map((project, index) => {
                const title = getProjectTitle(project);
                const description = getProjectDescription(project);

                return (
                  <article
                    className="project-card"
                    key={project.id}
                    data-aos="fade-up"
                    data-aos-delay={index * 150}
                    onClick={() => navigate(`/projects/${project.id}`)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        navigate(`/projects/${project.id}`);
                      }
                    }}
                    role="link"
                    tabIndex={0}
                    aria-label={`${title} ${t("projects.detailsLabel")}`}
                  >
                    <img
                      src={project.image}
                      alt={title || t("projects.imageAlt")}
                      loading="lazy"
                    />

                    <div className="project-overlay">
                      <div className="project-info">
                        <h3>{title}</h3>

                        <p>{description}</p>

                        <Link
                          to={`/projects/${project.id}`}
                          className="project-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {t("projects.readMore")}
                          <span>↗</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div
              className="projects-controls"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="projects-arrows">
                <button
                  type="button"
                  className="project-arrow"
                  onClick={() => scrollSlider(-1)}
                  aria-label={t("projects.previous")}
                >
                  ←
                </button>

                <button
                  type="button"
                  className="project-arrow project-arrow-next"
                  onClick={() => scrollSlider(1)}
                  aria-label={t("projects.next")}
                >
                  →
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;