
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../style/page/projects.css";
import { getProjects } from "../services/projectService";
import { useLanguage } from "../hooks/useLanguage";

function Projects() {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "all"
  );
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
    return language === "en"
      ? enValue || azValue || ""
      : azValue || enValue || "";
  };

  const getProjectCategoryObject = (project) => {
    if (
      project.category &&
      typeof project.category === "object"
    ) {
      return project.category;
    }

    return null;
  };

  const getProjectCategoryId = (project) => {
    const category = getProjectCategoryObject(project);

    return category?.id ?? project.categoryId ?? null;
  };

  const getProjectCategoryName = (project) => {
    const category = getProjectCategoryObject(project);

    if (category) {
      return getLocalizedValue(
        category.nameAz || category.name,
        category.nameEn
      );
    }

    return getLocalizedValue(
      project.categoryAz || project.category,
      project.categoryEn
    );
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

  // Kateqoriyalar project response-dan dinamik yaradılır
  const categories = useMemo(() => {
    const categoryMap = new Map();

    projects.forEach((project) => {
      const categoryId = getProjectCategoryId(project);
      const categoryName = getProjectCategoryName(project);

      if (!categoryName) return;

      const key =
        categoryId !== null && categoryId !== undefined
          ? String(categoryId)
          : categoryName.trim().toLowerCase();

      if (!categoryMap.has(key)) {
        categoryMap.set(key, {
          id: key,
          name: categoryName,
        });
      }
    });

    return Array.from(categoryMap.values());
  }, [projects, language]);

  // URL-dən gələn kateqoriyanı uyğunlaşdır
  useEffect(() => {
    const categoryParam = searchParams.get("category");

    if (!categoryParam) {
      setActiveCategory("all");
      return;
    }

    const normalizedParam = categoryParam.trim().toLowerCase();

    const matchedCategory = categories.find((category) => {
      return (
        String(category.id).toLowerCase() === normalizedParam ||
        category.name.trim().toLowerCase() === normalizedParam
      );
    });

    setActiveCategory(matchedCategory ? matchedCategory.id : "all");
  }, [searchParams, categories]);

  // Kateqoriya seçimi və URL yenilənməsi
  const handleCategoryChange = (category) => {
    setActiveCategory(category);

    if (category === "all") {
      setSearchParams({});
      return;
    }

    const selectedCategory = categories.find(
      (item) => String(item.id) === String(category)
    );

    if (selectedCategory) {
      setSearchParams({ category: selectedCategory.name });
    }
  };

  // Yeni layihələr birinci görünsün
  const sortedProjects = [...projects].sort((a, b) => {
    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

    return dateB - dateA;
  });

  const filteredProjects =
    activeCategory === "all"
      ? sortedProjects
      : sortedProjects.filter((project) => {
          const categoryId = getProjectCategoryId(project);

          if (categoryId !== null && categoryId !== undefined) {
            return String(categoryId) === String(activeCategory);
          }

          return (
            getProjectCategoryName(project).trim().toLowerCase() ===
            String(activeCategory).trim().toLowerCase()
          );
        });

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
          <button
            type="button"
            className={
              activeCategory === "all"
                ? "project-filter active"
                : "project-filter"
            }
            onClick={() => handleCategoryChange("all")}
            aria-pressed={activeCategory === "all"}
          >
            {t("projectsPage.categories.all")}
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={
                String(activeCategory) === String(category.id)
                  ? "project-filter active"
                  : "project-filter"
              }
              onClick={() => handleCategoryChange(category.id)}
              aria-pressed={
                String(activeCategory) === String(category.id)
              }
            >
              {category.name}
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
              const category = getProjectCategoryName(project);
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
                      {category}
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
