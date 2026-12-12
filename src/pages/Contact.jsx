
import { useState } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import { MapPin, Phone, Mail } from "lucide-react";

import { useLanguage } from "../hooks/useLanguage";
import { sendContactMessage } from "../services/contactService";
import "../style/page/contact.css";

function Contact() {
  const { t } = useLanguage();

  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormMessage("");
    setIsSuccess(false);
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const messageData = {
      fullName: formData.get("name")?.trim(),
      email: formData.get("email")?.trim(),
      subject: formData.get("subject")?.trim(),
      message: formData.get("message")?.trim(),
    };

    try {
      await sendContactMessage(messageData);

      setIsSuccess(true);
      setFormMessage("Mesajınız uğurla göndərildi.");
      form.reset();
    } catch (error) {
      console.error("Contact form error:", error.response?.data || error);

      setIsSuccess(false);
      setFormMessage(
        error.response?.data?.message ||
          "Mesaj göndərilmədi. Zəhmət olmasa bir daha cəhd edin."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content" data-aos="fade-right">
          <h1>{t("contact.heroTitle")}</h1>
          <p>{t("contact.heroDescription")}</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-heading" data-aos="fade-up">
            <h2>{t("contact.sectionTitle")}</h2>
          </div>

          <div className="contact-layout">
            <div className="contact-info" data-aos="fade-right">
              <h3>{t("contact.infoTitle")}</h3>

              <p className="contact-info-description">
                {t("contact.infoDescription")}
              </p>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <MapPin size={22} strokeWidth={1.8} />
                </div>
                <div>
                  <h4>{t("contact.addressTitle")}</h4>
                  <p>{t("contact.address")}</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Phone size={22} strokeWidth={1.8} />
                </div>
                <div>
                  <h4>{t("contact.phoneTitle")}</h4>
                  <a href="tel:+994559944555">055 994 45 55</a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <Mail size={22} strokeWidth={1.8} />
                </div>
                <div>
                  <h4>{t("contact.emailTitle")}</h4>
                  <a href="mailto:info@ecohub.az">info@ecohub.az</a>
                  <a href="mailto:earthfirst@ecohub.az">earthfirst@ecohub.az</a>

                </div>
              </div>

              

              <div className="contact-social">
                <h4>{t("contact.socialTitle")}</h4>

                <div className="contact-social-links">
                  <a href="https://www.instagram.com/ecohub.az/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <FaInstagram />
                  </a>
                  <a href="https://www.facebook.com/EcoHub.az/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <FaFacebookF />
                  </a>
                  <a href="https://www.linkedin.com/company/ecohub-azerbaijan/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <FaLinkedinIn />
                  </a>
                  <a href="https://www.youtube.com/channel/UCdKlBkodWtXjjmZCzpwDCIw" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    <FaYoutube />
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper" data-aos="fade-left">
              <h3>{t("contact.formTitle")}</h3>
              <p>{t("contact.formDescription")}</p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <div className="contact-input-group">
                    <label htmlFor="contact-name">
                      {t("contact.nameLabel")}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder={t("contact.namePlaceholder")}
                      required
                    />
                  </div>

                  <div className="contact-input-group">
                    <label htmlFor="contact-email">
                      {t("contact.emailLabel")}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="example@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-subject">
                    {t("contact.subjectLabel")}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder={t("contact.subjectPlaceholder")}
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-message">
                    {t("contact.messageLabel")}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="6"
                    placeholder={t("contact.messagePlaceholder")}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Göndərilir..."
                    : t("contact.submitButton")}
                </button>

                {formMessage && (
                  <p
                    className="contact-form-message"
                    role="status"
                    style={{
                      color: isSuccess ? "#087b38" : "#c62828",
                    }}
                  >
                    {formMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-map-section">
        <div className="contact-container">
          <div className="contact-heading" data-aos="fade-up">
            <h2>{t("contact.mapTitle")}</h2>
          </div>

          <div className="contact-map" data-aos="fade-up">
            <iframe
              title={t("contact.mapAlt")}
              src="https://maps.google.com/maps?q=40.4128165,49.8559525&z=17&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
