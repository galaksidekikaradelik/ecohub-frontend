
import React, { useRef } from "react";
import "../style/components/projects.css";

const projects = [
  {
    id: 1,
    category: "AĞACƏKMƏ",
    title: "Yaşıl gələcək naminə",
    description:
      "Ağacəkmə kampaniyaları vasitəsilə yaşıllıqların artırılması və ətraf mühitin qorunması.",
    image: "/images/project1.jpeg",
  },
  {
    id: 2,
    category: "TƏKRAR EMAL",
    title: "Tullantılara ikinci həyat",
    description:
      "Qablaşdırma tullantılarının toplanması və təkrar emal mədəniyyətinin təşviqi.",
    image: "/images/project2.jpeg",
  },
  {
    id: 3,
    category: "SU RESURSLARI",
    title: "Suya çıxış və su bərpası",
    description:
      "Yerli icmalar üçün suya çıxış imkanlarının yaxşılaşdırılması və su resurslarının bərpası.",
    image: "/images/project3.jpeg",
  },
  {
    id: 4,
    category: "ƏTRAF MÜHİT",
    title: "Təmiz sahillər",
    description:
      "Sahilyanı ərazilərin təmizlənməsi və ekoloji məsuliyyətin artırılması.",
    image: "/images/project4.jpeg",
  },
];

const Projects = () => {
  const sliderRef = useRef(null);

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
        <div className="projects-header">
          <div>
            <span className="projects-eyebrow">
              ECOHUB / LAYİHƏLƏR
            </span>

            <h2>Layihələrimiz<span>.</span></h2>
          </div>

        </div>

        {/* Projects Slider */}
        <div className="projects-slider" ref={sliderRef}>
          {projects.map((project) => (
            <article className="project-card" key={project.id}>

              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />

              <div className="project-overlay">

                <span className="project-category">
                  {project.category}
                </span>

                <div className="project-info">
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <a href="#contact" className="project-link">
                    Daha ətraflı
                    <span>↗</span>
                  </a>
                </div>

              </div>

              <span className="project-index">
                0{project.id}
              </span>

            </article>
          ))}
        </div>

        {/* Slider Controls */}
        <div className="projects-controls">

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
