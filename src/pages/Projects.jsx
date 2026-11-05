
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../style/page/projects.css";

const projects = [
  {
    number: "01",
    category: "Ağacəkmə",
    title: "Yaşıl gələcək naminə",
    description:
      "Ağacəkmə aksiyaları vasitəsilə yaşıllıq sahələrinin artırılması və ətraf mühitin qorunması.",
    image: "/images/project-trees.jpg",
  },
  {
    number: "02",
    category: "Təkrar emal",
    title: "Tullantılara ikinci həyat",
    description:
      "Qablaşdırma tullantılarının toplanması, çeşidlənməsi və təkrar emala yönləndirilməsi.",
    image: "/images/project-recycling.jpg",
  },
  {
    number: "03",
    category: "Su resursları",
    title: "Suya çıxış və su bərpası",
    description:
      "Yerli icmaların suya çıxış imkanlarının yaxşılaşdırılması və su ehtiyatlarının bərpası.",
    image: "/images/project-water.jpg",
  },
  {
    number: "04",
    category: "Ekoloji aksiyalar",
    title: "Təmiz sahillər",
    description:
      "Sahil ərazilərinin tullantılardan təmizlənməsi və ekoloji maarifləndirmənin artırılması.",
    image: "/images/project-cleanup.jpg",
  },
];

const categories = [
  "Hamısı",
  "Ağacəkmə",
  "Təkrar emal",
  "Su resursları",
  "Ekoloji aksiyalar",
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("Hamısı");

  const filteredProjects =
    activeCategory === "Hamısı"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <main className="projects-page">

      {/* HERO SECTION */}
      <section className="projects-hero">
        <div className="projects-hero-overlay"></div>

        <div className="projects-hero-content">
          <span className="projects-eyebrow">
            ECOHUB / LAYİHƏLƏR
          </span>

          <h1>
            Daha yaşıl gələcək
            <br />
            <span>birlikdə başlayır.</span>
          </h1>

          <p>
            Təbiəti qoruyan, resurslardan səmərəli istifadəni
            təşviq edən və dayanıqlı gələcəyi dəstəkləyən
            təşəbbüslərimizlə tanış olun.
          </p>

          <a
            href="#all-projects"
            className="projects-hero-button"
          >
            Layihələrimizi kəşf et
            <span>↓</span>
          </a>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        className="projects-section"
        id="all-projects"
      >

        {/* SECTION HEADING */}
        <div
          className="projects-heading"
          data-aos="fade-up"
        >
          <div>
            <span className="projects-section-label">
              FƏALİYYƏTİMİZ
            </span>

            <h2>
              Layihələrimiz<span>.</span>
            </h2>

            <p>
              Daha dayanıqlı Azərbaycan naminə həyata
              keçirdiyimiz ekoloji təşəbbüslər.
            </p>
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div
          className="projects-filters"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? "project-filter active"
                  : "project-filter"
              }
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article
              className="project-card"
              key={project.number}
              data-aos="fade-up"
              data-aos-delay={index * 120}
            >

              {/* PROJECT IMAGE */}
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-image-arrow">
                  ↗
                </span>
              </div>

              {/* PROJECT INFO */}
              <div className="project-info">

                <span className="project-category">
                  <span className="category-dot"></span>
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <Link
                  to={`/projects/${project.number}`}
                  className="project-link"
                >
                  Ətraflı məlumat
                  <span>→</span>
                </Link>

              </div>
            </article>
          ))}
        </div>

        {/* EMPTY MESSAGE */}
        {filteredProjects.length === 0 && (
          <p className="projects-empty">
            Bu kateqoriyada hələ layihə yoxdur.
          </p>
        )}

      </section>


    </main>
  );
}

export default Projects;
