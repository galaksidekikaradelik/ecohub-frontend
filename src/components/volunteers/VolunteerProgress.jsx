
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";

function VolunteerProgress({ step }) {
  const { t } = useLanguage();

  return (
    <div className="vol-progress">
      <div className="vol-progress-steps">
        <div
          className={`vol-progress-step ${
            step >= 1 ? "active" : ""
          }`}
        >
          <span className="vol-step-number">
            {step > 1 ? (
              <CheckCircle2 size={20} />
            ) : (
              "01"
            )}
          </span>

          <div>
            <strong>{t("volunteerProgress.personalInfo")}</strong>
          </div>
        </div>

        <div
          className={`vol-progress-step ${
            step >= 2 ? "active" : ""
          }`}
        >
          <span className="vol-step-number">02</span>

          <div>
            <strong>{t("volunteerProgress.skillsInterests")}</strong>
          </div>
        </div>
      </div>

      <div className="vol-progress-track">
        <div
          className={`vol-progress-fill ${
            step === 2 ? "complete" : ""
          }`}
        />
      </div>
    </div>
  );
}

export default VolunteerProgress;
