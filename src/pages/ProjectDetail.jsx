
import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import "../style/page/project-detail.css";

const projectDetails = {
  "01": {
    category: "Ağacəkmə",
    title: "Yaşıl gələcək naminə",
    subtitle:
      "Bu gün əkilən hər ağac gələcəyimiz üçün atılan bir addımdır.",
    image: "/images/project-trees.webp",
    description:
      "EcoHub yaşıllıq sahələrinin artırılması, təbii ekosistemlərin qorunması və ekoloji məsuliyyətin təşviqi istiqamətində ağacəkmə təşəbbüsləri həyata keçirir.",
    mission:
      "Əsas məqsəd yaşıllıq sahələrinin genişləndirilməsi, ağacların qorunması və icmaların ətraf mühitin mühafizəsində iştirakının artırılmasıdır.",
    activities: [
      "Ağacəkmə aksiyalarının təşkili",
      "Ekoloji maarifləndirmə tədbirləri",
      "Yerli icmaların təşəbbüslərə cəlb edilməsi",
      "Yaşıllıqların qorunmasının təşviqi",
    ],
  },

  "02": {
    category: "Təkrar emal",
    title: "Tullantılara ikinci həyat",
    subtitle:
      "Tullantı deyil, yenidən istifadə oluna biləcək resurs.",
    image: "/images/project-recycling.webp",
    description:
      "EcoHub qablaşdırma tullantılarının toplanması, çeşidlənməsi və təkrar emala yönləndirilməsi istiqamətində təşəbbüslər həyata keçirir.",
    mission:
      "Əsas məqsəd tullantıların ətraf mühitə mənfi təsirini azaltmaq və cəmiyyətdə təkrar emal mədəniyyətini inkişaf etdirməkdir.",
    activities: [
      "Qablaşdırma tullantılarının toplanması",
      "Tullantıların çeşidlənməsinin təşviqi",
      "Təkrar emal mədəniyyətinin təbliği",
      "İcma əsaslı ekoloji tədbirlər",
    ],
  },

  "03": {
    category: "Su resursları",
    title: "Suya çıxış və su bərpası",
    subtitle:
      "Su həyatdır. Onun qorunması hamımızın məsuliyyətidir.",
    image: "/images/project-water.webp",
    description:
      "EcoHub yerli icmalar üçün suya çıxış imkanlarının yaxşılaşdırılması və su resurslarının dayanıqlı idarə olunmasını dəstəkləyən təşəbbüslərə diqqət yetirir.",
    mission:
      "Əsas məqsəd su resurslarının qorunması, sudan səmərəli istifadənin təşviqi və icmaların suya çıxış imkanlarının yaxşılaşdırılmasına töhfə verməkdir.",
    activities: [
      "Suya çıxış təşəbbüslərinin dəstəklənməsi",
      "Su ehtiyatlarının qorunması",
      "Sudan səmərəli istifadənin təşviqi",
      "Su mövzusunda maarifləndirmə",
    ],
  },

  "04": {
    category: "Ekoloji aksiyalar",
    title: "Təmiz sahillər",
    subtitle:
      "Təmiz ətraf mühit daha sağlam gələcəyin əsasını təşkil edir.",
    image: "/images/project-cleanup.webp",
    description:
      "EcoHub sahilyanı ərazilərin tullantılardan təmizlənməsi və ekoloji məsuliyyətin artırılması məqsədilə təmizlik aksiyaları və maarifləndirmə təşəbbüsləri həyata keçirir.",
    mission:
      "Əsas məqsəd sahil ekosistemlərinin qorunması, tullantıların azaldılması və könüllülərin ətraf mühitin mühafizəsinə cəlb edilməsidir.",
    activities: [
      "Sahil təmizlik aksiyalarının təşkili",
      "Könüllülərin cəlb edilməsi",
      "Tullantıların düzgün idarə olunmasının təşviqi",
      "Ekoloji maarifləndirmə tədbirləri",
    ],
  },
};

function ProjectDetail() {
  const { id } = useParams();
  const project = projectDetails[String(id).padStart(2, "0")];
  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <main className="project-detail-page">

      {/* HERO */}
      <section
        className="project-detail-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,35,16,.72), rgba(0,35,16,.72)), url("${project.image}")`,
        }}
      >
        <div className="project-detail-hero-content">
          <Link to="/projects" className="project-back-link">
            ← Bütün layihələr
          </Link>

          <span className="project-detail-category">
            {project.category}
          </span>

          <h1>{project.title}</h1>

          <p>{project.subtitle}</p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="project-detail-content">

        <div
          className="project-detail-main"
          data-aos="fade-up"
        >
          <span className="project-detail-label">
            LAYİHƏ HAQQINDA
          </span>

          <h2>Birlikdə daha böyük dəyişiklik yarada bilərik.</h2>

          <p>{project.description}</p>

          <div className="project-detail-mission">
            <h3>Layihənin məqsədi</h3>
            <p>{project.mission}</p>
          </div>
        </div>

        <aside
          className="project-detail-sidebar"
          data-aos="fade-left"
        >
          <h3>Əsas fəaliyyətlər</h3>

          <ul>
            {project.activities.map((activity, index) => (
              <li key={index}>
                <span>✓</span>
                {activity}
              </li>
            ))}
          </ul>

          <Link to="/contact" className="project-contact-link">
            Bizimlə əlaqə saxla
            <span>↗</span>
          </Link>
        </aside>

      </section>

      {/* IMAGE */}
      <section
        className="project-detail-image-section"
        data-aos="fade-up"
      >
        <img src={project.image} alt={project.title} />
      </section>

      {/* BOTTOM */}
      <section
        className="project-detail-bottom"
        data-aos="fade-up"
      >
        <h2>Ekoloji dəyişimin bir hissəsi ol.</h2>
        <p>
          Daha yaşıl və dayanıqlı gələcək üçün EcoHub ilə
          birlikdə hərəkət et.
        </p>
        <Link to="/contact">
          Bizə qoşul <span>↗</span>
        </Link>
      </section>

    </main>
  );
}

export default ProjectDetail;
