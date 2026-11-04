
import React from "react";
import "../style/page/projects.css";

const projects = [
  {
    number: "01",
    category: "Yaşıllaşdırma",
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
    category: "Su ehtiyatları",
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

function Projects() {
  return (
    <main className="projects-page">

      <section className="projects-hero">
        <div className="projects-hero-content">
          <span> ECOHUB / LAYİHƏLƏR </span>
          <h1>Gələcək üçün birlikdə hərəkət edirik.</h1>
          <p>
            Təbiəti qoruyan, resurslardan səmərəli istifadəni
            təşviq edən və dayanıqlı gələcəyi dəstəkləyən
            təşəbbüslərimiz.
          </p>
        </div>
      </section>

      <section className="projects-section">
        <div className="projects-heading">
          <span>FƏALİYYƏTİMİZ</span>
          <h2>Layihələrimiz</h2>
          <p>
            Daha yaşıl və dayanıqlı Azərbaycan naminə
            həyata keçirdiyimiz layihələrlə tanış olun.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <span className="project-number">
                  {project.number}
                </span>
              </div>

              <div className="project-info">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <a href={`/projects/${project.number}`}>
                  Daha ətraflı <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}

export default Projects;
