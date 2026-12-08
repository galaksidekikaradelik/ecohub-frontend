
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../style/page/projects.css";
import { getProjects } from "../services/projectService";
import { useLanguage } from "../hooks/useLanguage";

const categoryOptions = [
  { value: "all", key: "all" },
  { value: "Ağacəkmə", key: "treePlanting" },
  { value: "Təkrar emal", key: "recycling" },
  { value: "Su resursları", key: "water" },
  { value: "Ekoloji aksiyalar", key: "environmental" },
];

function Projects() {
  const { language, t } = useLanguage();

  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        setError(false);

        const data = await getProjects();
        setProjects(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Layihələr yüklənmədi:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  const getLocalizedValue = (azValue, enValue) => {
    if (language === "en") {
      return enValue || azValue || "";
    }

    return azValue || enValue || "";
  };

  const getProjectCategory = (project) => {
    if (typeof project.category === "object") {
      return (
        project.category?.nameAz ||
        project.category?.name ||
        project.category?.nameEn ||
        ""
      );
    }

    return project.categoryAz || project.category || project.categoryEn || "";
  };

  const getProjectTitle = (project) => {
    return getLocalizedValue(
      project.titleAz || project.title,
      project.titleEn
    );
  };

  const getProjectDescription = (project) => {
    return getLocalizedValue(
      project.descriptionAz || project.description,
      project.descriptionEn
    );
  };

  const getCategoryLabel = (category) => {
    const option = categoryOptions.find(
      (item) => item.value === category
    );

    if (option) {
      return t(`projectsPage.categories.${option.key}`);
    }

    return category;
  };

  // Yeni əlavə olunan layihələr birinci görünsün
  const sortedProjects = [...projects].sort((a, b) => {
    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

    return dateB - dateA;
  });

  const filteredProjects =
    activeCategory === "all"
      ? sortedProjects
      : sortedProjects.filter(
          (project) => getProjectCategory(project) === activeCategory
        );

  return (
    <main className="projects-page">
      <section className="projects-hero">
        <div className="projects-hero-overlay"></div>

        <div className="projects-hero-content">
          <h1>
            {t("projectsPage.heroTitle1")}
            <br />
            <span>{t("projectsPage.heroTitle2")}</span>
          </h1>

          <p>{t("projectsPage.heroDescription")}</p>

          <a href="#all-projects" className="projects-hero-button">
            {t("projectsPage.heroButton")}
            <span>↓</span>
          </a>
        </div>
      </section>

      <section className="projects-section" id="all-projects">
        <div className="projects-heading" data-aos="fade-up">
          <div>
            <h2>
              {t("projectsPage.sectionTitle")}<span>.</span>
            </h2>
          </div>
        </div>

        <div
          className="projects-filters"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {categoryOptions.map((category) => (
            <button
              key={category.value}
              type="button"
              className={
                activeCategory === category.value
                  ? "project-filter active"
                  : "project-filter"
              }
              onClick={() => setActiveCategory(category.value)}
              aria-pressed={activeCategory === category.value}
            >
              {t(`projectsPage.categories.${category.key}`)}
            </button>
          ))}
        </div>

        {loading && (
          <p className="projects-empty">
            {t("projectsPage.loading")}
          </p>
        )}

        {!loading && error && (
          <p className="projects-empty">
            {t("projectsPage.error")}
          </p>
        )}

        {!loading && !error && (
          <div className="projects-grid">
            {filteredProjects.map((project, index) => {
              const projectId = project.id ?? project.number;
              const category = getProjectCategory(project);
              const title = getProjectTitle(project);
              const description = getProjectDescription(project);

              return (
                <article
                  className="project-card"
                  key={projectId}
                  data-aos="fade-up"
                  data-aos-delay={index * 120}
                >
                  <div className="project-image">
                    <img
                      src={project.imageUrl || project.image}
                      alt={title || t("projectsPage.imageAlt")}
                      loading="lazy"
                    />

                    <span className="project-number">
                      {String(project.number ?? index + 1).padStart(2, "0")}
                    </span>

                    <span className="project-image-arrow">↗</span>
                  </div>

                  <div className="project-info">
                    <span className="project-category">
                      <span className="category-dot"></span>
                      {getCategoryLabel(category)}
                    </span>

                    <h3>{title}</h3>

                    <p>{description}</p>

                    <Link
                      to={`/projects/${projectId}`}
                      className="project-link"
                    >
                      {t("projectsPage.readMore")}
                      <span>→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {!loading && !error && filteredProjects.length === 0 && (
          <p className="projects-empty">
            {t("projectsPage.empty")}
          </p>
        )}
      </section>
    </main>
  );
}

export default Projects;
