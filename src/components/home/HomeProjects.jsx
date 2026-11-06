
import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../style/components/projects.css";

const projects = [
  {
    id: 1,
    category: "AĞACƏKMƏ",
    title: "Yaşıl gələcək naminə",
    description:
      "Ağacəkmə aksiyaları vasitəsilə yaşıllıq sahələrinin artırılması və ətraf mühitin qorunması.",
    image: "/images/project-trees.webp",
  },
  {
    id: 2,
    category: "TƏKRAR EMAL",
    title: "Tullantılara ikinci həyat",
    description:
      "Qablaşdırma tullantılarının toplanması, çeşidlənməsi və təkrar emala yönləndirilməsi.",
    image: "/images/project-recycling.webp",
  },
  {
    id: 3,
    category: "SU RESURSLARI",
    title: "Suya çıxış və su bərpası",
    description:
      "Yerli icmaların suya çıxış imkanlarının yaxşılaşdırılması və su ehtiyatlarının bərpası.",
    image: "/images/project-water.webp",
  },
  {
    id: 4,
    category: "ƏTRAF MÜHİT",
    title: "Təmiz sahillər",
    description:
      "Sahil ərazilərinin tullantılardan təmizlənməsi və ekoloji maarifləndirmənin artırılması.",
    image: "/images/project-cleanup.webp",
  },
];

const Projects = () => {
  const sliderRef = useRef(null);
  const navigate = useNavigate();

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

  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        {/* Section Header */}
        <div className="projects-header" data-aos="fade-up">
          <div>
            <h2>
              Layihələrimiz<span>.</span>
            </h2>
          </div>
        </div>

        {/* Projects Slider */}
        <div className="projects-slider" ref={sliderRef}>
          {projects.map((project, index) => (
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
              aria-label={`${project.title} layihəsinin ətraflı məlumatı`}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />

              <div className="project-overlay">
                <div className="project-info">
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <Link
                    to={`/projects/${project.id}`}
                    className="project-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Daha ətraflı
                    <span>↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Slider Controls */}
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
              aria-label="Əvvəlki layihə"
            >
              ←
            </button>

            <button
              type="button"
              className="project-arrow project-arrow-next"
              onClick={() => scrollSlider(1)}
              aria-label="Növbəti layihə"
            >
              →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
