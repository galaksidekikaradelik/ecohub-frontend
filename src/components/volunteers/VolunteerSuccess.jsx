import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";

function VolunteerSuccess({ onReset }) {
  const { t } = useLanguage();

  return (
    <main className="volunteers-page">
      <section className="vol-success">
        <div className="vol-success-icon">
          <CheckCircle2 size={48} />
        </div>

        <h1>{t("volunteerSuccess.title")}</h1>

        <p>{t("volunteerSuccess.description")}</p>

        <button type="button" onClick={onReset}>
          {t("volunteerSuccess.button")}
        </button>
      </section>
    </main>
  );
}

export default VolunteerSuccess;
