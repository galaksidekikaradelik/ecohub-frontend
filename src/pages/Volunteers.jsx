
import VolunteerHero from "../components/volunteers/VolunteerHero";
import VolunteerProgress from "../components/volunteers/VolunteerProgress";
import VolunteerSuccess from "../components/volunteers/VolunteerSuccess";
import VolunteerStepOne from "../components/volunteers/VolunteerStepOne";
import VolunteerStepTwo from "../components/volunteers/VolunteerStepTwo";
import useVolunteerForm from "../hooks/useVolunteerForm";
import { useLanguage } from "../hooks/useLanguage";

import "../style/page/volunteers.css";

function Volunteers() {
  const { t } = useLanguage();

  const {
    step,
    form,
    errors,
    submitted,
    submitting,
    submitError,
    updateField,
    toggleInterest,
    goToNextStep,
    goToPreviousStep,
    handleSubmit,
    resetForm,
  } = useVolunteerForm();

  return (
    <main className="volunteers-page">
      <VolunteerHero />

      <section
        className="vol-form-section"
        id="volunteer-form"
      >
        <div className="vol-container">
          <div
            className="vol-section-heading"
            data-aos="fade-up"
          >
            <span>{t("volunteersPage.eyebrow")}</span>

            <h2>{t("volunteersPage.title")}</h2>

            <p>{t("volunteersPage.description")}</p>
          </div>

          {submitted ? (
            <VolunteerSuccess onReset={resetForm} />
          ) : (
            <div className="vol-form-card">
              <VolunteerProgress step={step} />

              <form onSubmit={handleSubmit} noValidate>
                {step === 1 && (
                  <VolunteerStepOne
                    form={form}
                    errors={errors}
                    updateField={updateField}
                  />
                )}

                {step === 2 && (
                  <VolunteerStepTwo
                    form={form}
                    errors={errors}
                    updateField={updateField}
                    toggleInterest={toggleInterest}
                  />
                )}

                {submitError && (
                  <div className="vol-error">
                    {submitError}
                  </div>
                )}

                <div className="vol-form-actions">
                  {step === 2 && (
                    <button
                      type="button"
                      className="vol-back-button"
                      onClick={goToPreviousStep}
                      disabled={submitting}
                    >
                      {t("volunteersPage.back")}
                    </button>
                  )}

                  {step === 1 ? (
                    <button
                      type="button"
                      className="vol-next-button"
                      onClick={goToNextStep}
                    >
                      {t("volunteersPage.next")}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="vol-next-button"
                      disabled={submitting}
                    >
                      {submitting
                        ? t("volunteersPage.submitting")
                        : t("volunteersPage.submit")}
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Volunteers;