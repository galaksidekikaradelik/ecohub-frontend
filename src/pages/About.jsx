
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

import "../style/page/about.css";

const goals = [
  "Ətraf mühitin vəziyyətinin yaxşılaşdırılmasına yönəldilmiş bütün ekoloji fəaliyyətləri dəstəkləmək",
  "Plastik tullantıları təkrar emala cəlb etməklə ölkəmizdə ekoloji vəziyyətin yaxşılaşdırılması",
  "Plastik tullantıların idarə edilməsi sisteminin təkmilləşdirilməsi",
  "İnsanlarda ekoloji tərbiyəni təbliğ etmək",
];

const activities = [
  {
    number: "01",
    icon: Sprout,
    title: "Ekoloji maariflənmə",
    size: "large",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Ekoloji innovasiya",
  },
  {
    number: "03",
    icon: Recycle,
    title: "Təkrar emal",
  },
  {
    number: "04",
    icon: TreePine,
    title: "Ağacəkmə aksiyaları",
  },
  {
    number: "05",
    icon: Waves,
    title: "Təmizlik aksiyaları",
  },
  {
    number: "06",
    icon: Globe2,
    title: "Dayanıqlılıq fəaliyyətləri",
  },
  {
    number: "07",
    icon: RefreshCw,
    title: "Dövri iqtisadiyyatın inkişafı",
    size: "wide",
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Tükəzban Hüseynova",
    position: "Sədr",
    image: "/images/team-1.png",
  },
  {
    id: 2,
    name: "Əlirza Əliyev",
    position: "Maliyyə və strateji planlama meneceri",
    image: "/images/team-2.png",
  },
  {
    id: 3,
    name: "Türkan Şahvələdli",
    position: "Maarifləndirmə və kommunikasiya meneceri",
    image: "/images/team-3.png",
  },
    {
    id: 4,
    name: "Raul İsrafilov",
    position: "Layihələrin idarəedilməsi mütəxəssisi",
    image: "/images/team-4.png",
  },
  {
    id: 5,
    name: "Murad Şükürlü",
    position: "Kommunikasiya mütəxəssisi",
    image: "/images/team-5.png",
  },
  {
    id: 6,
    name: "Zaur Məmmədov",
    position: "Satınalma və təchizat mütəxəssisi",
    image: "/images/team-6.png",
  },
    {
    id: 7,
    name: "Rauf Zeynalov",
    position: "Baş rəqəmsal inzibatçı",
    image: "/images/team-7.png",
  },
  {
    id: 8,
    name: "Məhəmmədəli Kazımov",
    position: "IT mütəxəssisi",
    image: "/images/team-8.png",
  },

];

function About() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <div className="about-container about-hero-inner">
          <div className="about-hero-content" data-aos="fade-up">
            <h1>
              Daha yaxşı ətraf mühit,
              <span> daha yaxşı gələcək.</span>
            </h1>

            <p>
              Təbiəti qorumaq, resurslardan səmərəli istifadə etmək və
              dayanıqlı gələcək qurmaq üçün birlikdə çalışırıq.
            </p>

            <Link to="/projects" className="about-hero-link">
              Fəaliyyətimizi kəşf et
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* BİZ KİMİK */}
      <section className="about-who">
        <div className="about-container who-layout">
          <div className="who-heading" data-aos="fade-right">
            <h2>
              Biz kimik<span>?</span>
            </h2>

            <div className="who-image">
              <img
                src="/images/about-content.png"
                alt="EcoHub ekoloji təşəbbüsləri"
              />
            </div>
          </div>

          <div className="who-description" data-aos="fade-left">
            <span className="who-big-mark">“</span>

            <p>
              "Daha yaxşı ətraf mühit, Daha yaxşı gələcək" şüarı ilə ekoloji
              dayanıqlılığa nail olmağı hədəfləyən, ekoloji məsuliyyət hissini
              aşılayan, qablaşdırma tullantılarının dövri iqtisadiyyata cəlbini
              stimullaşdıran həllər təklif edən, sudan səmərəli istifadəni və
              ağacəkməni təşviq edən, eləcə də müxtəlif maraqlı tərəfləri –
              dövlət qurumları, iş dünyası, ictimai təşkilatları və fərdləri
              ekoloji məqsədlərə nail olmaq üçün birləşdirən platformayıq.
            </p>

            <div className="who-bottom-line">
              <span></span>
            </div>
          </div>
        </div>
      </section>

      {/* MİSSİYAMIZ */}
      <section className="about-purpose">
        <div className="about-container purpose-layout">
          <div className="purpose-intro" data-aos="fade-right">
            <h2>Missiyamız</h2>

            <p>
              Bizim missiyamız plastik tullantılarının ətraf mühitə mənfi
              təsirinin azalmasına kömək etmək, təkrar emala dəstək göstərmək,
              bu sahədə innovativ həllər tətbiq etmək və sıfır tullantı
              fəlsəfəsi təbliğ edib daha çox insanı bu fəaliyyətlərə cəlb
              etməkdir.
            </p>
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

      {/* FƏALİYYƏT İSTİQAMƏTLƏRİ */}
      <section className="about-work">
        <div className="about-container">
          <div className="work-heading" data-aos="fade-up">
            <div>
              <h2>
                Nə edirik<span>?</span>
              </h2>
            </div>
          </div>

          <div className="work-grid">
            {activities.map((activity, index) => {
              const ActivityIcon = activity.icon;

              return (
                <article
                  className={`work-card ${activity.size || ""}`}
                  key={activity.number}
                  data-aos="fade-up"
                  data-aos-delay={(index % 3) * 100}
                >
                  <div className="work-card-top">
                    <span>{activity.number}</span>

                    <span className="work-icon">
                      <ActivityIcon
                        size={27}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <h3>{activity.title}</h3>

                  <span className="work-card-line"></span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* KOMANDAMIZ */}
      <section className="about-people">
        <div className="about-container">
          <div className="people-heading" data-aos="fade-up">
            <h2>
              Komandamız<span>.</span>
            </h2>
          </div>

          <div className="people-grid">
            {teamMembers.map((member, index) => (
              <article
                className="person-card"
                key={member.id}
                data-aos="fade-up"
                data-aos-delay={index * 120}
              >
                <div className="person-image">
                  <img src={member.image} alt={member.name} />

                  <span className="person-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="person-info">
                  <div>
                    <h3>{member.name}</h3>
                    <p>{member.position}</p>
                  </div>

                  <ArrowUpRight
                    className="person-arrow"
                    size={23}
                    strokeWidth={1.8}
                  />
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
