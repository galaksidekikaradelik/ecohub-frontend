import { useState } from "react";
import { Link } from "react-router-dom";
import "../style/page/contact.css";

function Contact() {
  const [formMessage, setFormMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormMessage(
      "Formanız hazırdır. Mesajların göndərilməsi üçün e-poçt və ya backend inteqrasiyası lazımdır."
    );
  };

  return (
    <main className="contact-page">
      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-content" data-aos="fade-right">
          <span className="contact-hero-label">ECOHUB • ƏLAQƏ</span>

          <h1>Bizimlə əlaqə</h1>

          <p>
            Suallarınız, təklifləriniz və əməkdaşlıq müraciətləriniz üçün
            bizimlə əlaqə saxlayın. Daha yaşıl gələcəyi birlikdə quraq.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-heading" data-aos="fade-up">
            <span>ƏLAQƏ SAXLAYIN</span>
            <h2>Sizi dinləməyə hazırıq</h2>
            <p>
              Bizimlə əlaqə saxlamaq üçün aşağıdakı məlumatlardan istifadə
              edə və ya mesajınızı göndərə bilərsiniz.
            </p>
          </div>

          <div className="contact-layout">
            {/* CONTACT INFORMATION */}
            <div className="contact-info" data-aos="fade-right">
              <h3>Əlaqə məlumatları</h3>

              <p className="contact-info-description">
                Fikirləriniz və təklifləriniz bizim üçün dəyərlidir.
                Bizimlə əlaqə saxlayın.
              </p>

              <div className="contact-info-item">
                <div className="contact-icon">⌖</div>
                <div>
                  <h4>Ünvan</h4>
                  <p>Zaur Nudirəliyev küçəsi, 79, Bakı, Azərbaycan</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">☎</div>
                <div>
                  <h4>Telefon</h4>
                  <a href="tel:+994559944555">055 994 45 55</a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">✉</div>
                <div>
                  <h4>E-poçt</h4>
                  <a href="mailto:info@ecohub.az">info@ecohub.az</a>
                </div>
              </div>

              <div className="contact-social">
                <h4>Bizi sosial şəbəkələrdə izləyin</h4>

                <div className="contact-social-links">
                  <a href="#" aria-label="Instagram">IG</a>
                  <a href="#" aria-label="Facebook">FB</a>
                  <a href="#" aria-label="LinkedIn">IN</a>
                  <a href="#" aria-label="YouTube">YT</a>
                </div>
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="contact-form-wrapper" data-aos="fade-left">
              <h3>Bizə mesaj göndərin</h3>

              <p>
                Formu doldurun, sizinlə əlaqə saxlayaq.
              </p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <div className="contact-input-group">
                    <label htmlFor="contact-name">Ad və soyad</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Adınızı daxil edin"
                      required
                    />
                  </div>

                  <div className="contact-input-group">
                    <label htmlFor="contact-email">E-poçt</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="example@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-subject">Mövzu</label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Mesajınızın mövzusu"
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-message">Mesajınız</label>
                  <textarea
                    id="contact-message"
                    rows="6"
                    placeholder="Mesajınızı buraya yazın..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="contact-submit">
                  Mesaj göndər
                </button>

                {formMessage && (
                  <p className="contact-form-message" role="status">
                    {formMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="contact-map-section">
        <div className="contact-container">
          <div className="contact-heading" data-aos="fade-up">
            <span>BİZİ TAPIN</span>
            <h2>Harada yerləşirik?</h2>
          </div>

          <div className="contact-map" data-aos="fade-up">
            <iframe
              title="EcoHub ofisinin yerləşdiyi ünvan"
              src="https://maps.google.com/maps?q=40.4128165,49.8559525&z=17&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="contact-cta">
        <div className="contact-cta-content" data-aos="fade-up">
          <span>BİRLİKDƏ DAHA GÜCLÜYÜK</span>

          <h2>
            Daha yaşıl gələcək üçün
            <br />
            bizimlə birləşin!
          </h2>

          <p>
            Ekoloji təşəbbüslərimizdə iştirak edin və dəyişimin bir hissəsi olun.
          </p>

          <Link to="/projects" className="contact-cta-button">
            Layihələrimizə bax
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Contact;