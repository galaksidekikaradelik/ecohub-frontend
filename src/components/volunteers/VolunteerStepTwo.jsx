
import VolunteerFormField from "./VolunteerFormField";
import {
  canvaOptions,
  interestOptions,
} from "../../data/volunteerOptions";
import { useLanguage } from "../../hooks/useLanguage";

function VolunteerStepTwo({
  form,
  errors,
  updateField,
  toggleInterest,
}) {
  const { t } = useLanguage();

  const renderTextarea = (label, name, placeholder) => (
    <VolunteerFormField
      label={t(`volunteerStepTwo.fields.${label}`)}
      name={name}
      value={form[name]}
      onChange={updateField}
      error={errors[name]}
      placeholder={t(`volunteerStepTwo.placeholders.${placeholder}`)}
      textarea
    />
  );

  const canvaLabels = {
    Xeyr: "canvaNo",
    "Orta səviyyə": "canvaMedium",
    "Yüksək səviyyə": "canvaHigh",
  };

  const interestLabels = {
    "Layihələrin idarəolunması": "projectManagement",
    "Məzmunların yazılması, hazırlanması": "contentCreation",
    "Videolarda çıxış etmək": "videoAppearance",
  };

  return (
    <div className="vol-form-content">
      <div className="vol-form-title">
        <span>02 / 02</span>
        <h3>{t("volunteerStepTwo.title")}</h3>
        <p>{t("volunteerStepTwo.description")}</p>
      </div>

      <div className="vol-form-grid">
        {renderTextarea("languages", "languages", "languages")}

        {renderTextarea("computerSkills", "computerSkills", "computerSkills")}

        <div className="vol-field vol-field-full">
          <label>
            {t("volunteerStepTwo.fields.canva")} <span>*</span>
          </label>

          <div className="vol-radio-group">
            {canvaOptions.map((item) => (
              <label className="vol-choice" key={item}>
                <input
                  type="radio"
                  name="canva"
                  value={item}
                  checked={form.canva === item}
                  onChange={() => updateField("canva", item)}
                />
                <span>
                  {t(`volunteerStepTwo.options.${canvaLabels[item]}`)}
                </span>
              </label>
            ))}
          </div>

          {errors.canva && (
            <small className="vol-error">{errors.canva}</small>
          )}
        </div>

        <div className="vol-field vol-field-full">
          <label>
            {t("volunteerStepTwo.fields.interests")} <span>*</span>
          </label>

          <div className="vol-checkbox-group">
            {interestOptions.map((item) => (
              <label className="vol-choice" key={item}>
                <input
                  type="checkbox"
                  checked={form.interests.includes(item)}
                  onChange={() => toggleInterest(item)}
                />
                <span>
                  {t(`volunteerStepTwo.options.${interestLabels[item]}`)}
                </span>
              </label>
            ))}

            <label className="vol-choice">
              <input
                type="checkbox"
                checked={form.interests.includes("Digər")}
                onChange={() => toggleInterest("Digər")}
              />
              <span>{t("volunteerStepTwo.options.other")}</span>
            </label>
          </div>

          {form.interests.includes("Digər") && (
            <input
              className="vol-other-input"
              value={form.interestOther}
              onChange={(e) =>
                updateField("interestOther", e.target.value)
              }
              placeholder={t("volunteerStepTwo.placeholders.interestOther")}
            />
          )}

          {errors.interests && (
            <small className="vol-error">{errors.interests}</small>
          )}
        </div>

        {renderTextarea("experience", "experience", "experience")}

        {renderTextarea("expectations", "expectations", "expectations")}

        <div className="vol-field vol-field-full">
          <label>
            {t("volunteerStepTwo.fields.social")} <span>*</span>
          </label>

          <p className="vol-field-hint">
            {t("volunteerStepTwo.hints.social")}
          </p>

          <input
            value={form.instagram}
            onChange={(e) => updateField("instagram", e.target.value)}
            placeholder={t("volunteerStepTwo.placeholders.instagram")}
            type="url"
          />

          <input
            value={form.facebook}
            onChange={(e) => updateField("facebook", e.target.value)}
            placeholder={t("volunteerStepTwo.placeholders.facebook")}
            type="url"
          />

          <input
            value={form.linkedin}
            onChange={(e) => updateField("linkedin", e.target.value)}
            placeholder={t("volunteerStepTwo.placeholders.linkedin")}
            type="url"
          />

          {errors.social && (
            <small className="vol-error">{errors.social}</small>
          )}
        </div>

        {renderTextarea("extraNotes", "extraNotes", "extraNotes")}
      </div>
    </div>
  );
}

export default VolunteerStepTwo;