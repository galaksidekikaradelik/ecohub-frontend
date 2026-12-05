
import VolunteerFormField from "./VolunteerFormField";
import {
  genderOptions,
  educationOptions,
} from "../../data/volunteerOptions";
import { useLanguage } from "../../hooks/useLanguage";

function VolunteerStepOne({ form, errors, updateField }) {
  const { t } = useLanguage();

  const renderInput = (label, name, placeholder, type = "text") => (
    <VolunteerFormField
      label={t(`volunteerStepOne.fields.${label}`)}
      name={name}
      value={form[name]}
      onChange={updateField}
      error={errors[name]}
      placeholder={placeholder ? t(`volunteerStepOne.placeholders.${placeholder}`) : ""}
      type={type}
    />
  );

  const genderLabels = {
    Qadın: "female",
    Kişi: "male",
  };

  const educationLabels = {
    "Natamam orta": "incompleteSecondary",
    "Tam orta": "secondary",
    "Orta-ixtisas": "vocational",
    Bakalavr: "bachelor",
    Magistr: "master",
    Digər: "other",
  };

  return (
    <div className="vol-form-content">
      <div className="vol-form-title">
        <span>01 / 02</span>
        <h3>{t("volunteerStepOne.title")}</h3>
        <p>{t("volunteerStepOne.description")}</p>
      </div>

      <div className="vol-form-grid">
        {renderInput("firstName", "firstName", "firstName")}

        {renderInput("lastName", "lastName", "lastName")}

        {renderInput("fatherName", "fatherName", "fatherName")}

        <div className="vol-field">
          <label>
            {t("volunteerStepOne.fields.gender")} <span>*</span>
          </label>

          <div className="vol-radio-group">
            {genderOptions.map((item) => (
              <label className="vol-choice" key={item}>
                <input
                  type="radio"
                  name="gender"
                  value={item}
                  checked={form.gender === item}
                  onChange={() => updateField("gender", item)}
                />
                <span>
                  {t(`volunteerStepOne.options.${genderLabels[item]}`)}
                </span>
              </label>
            ))}
          </div>

          {errors.gender && (
            <small className="vol-error">{errors.gender}</small>
          )}
        </div>

        {renderInput("birthDate", "birthDate", "", "date")}

        {renderInput("email", "email", "email", "email")}

        {renderInput("phone", "phone", "phone", "tel")}

        <VolunteerFormField
          label={t("volunteerStepOne.fields.address")}
          name="address"
          value={form.address}
          onChange={updateField}
          error={errors.address}
          placeholder={t("volunteerStepOne.placeholders.address")}
          fullWidth
        />

        <div className="vol-field">
          <label htmlFor="citizenship">
            {t("volunteerStepOne.fields.citizenship")} <span>*</span>
          </label>

          <select
            id="citizenship"
            value={form.citizenship}
            onChange={(e) => updateField("citizenship", e.target.value)}
          >
            <option value="Azərbaycanlı">
              {t("volunteerStepOne.options.azerbaijani")}
            </option>
            <option value="Digər">
              {t("volunteerStepOne.options.other")}
            </option>
          </select>

          {errors.citizenship && (
            <small className="vol-error">{errors.citizenship}</small>
          )}
        </div>

        {form.citizenship === "Digər" && (
          <VolunteerFormField
            label={t("volunteerStepOne.fields.citizenshipOther")}
            name="citizenshipOther"
            value={form.citizenshipOther}
            onChange={updateField}
            error={errors.citizenshipOther}
            placeholder={t("volunteerStepOne.placeholders.citizenshipOther")}
          />
        )}

        <div className="vol-field">
          <label htmlFor="education">
            {t("volunteerStepOne.fields.education")} <span>*</span>
          </label>

          <select
            id="education"
            value={form.education}
            onChange={(e) => updateField("education", e.target.value)}
          >
            <option value="">
              {t("volunteerStepOne.placeholders.education")}
            </option>

            {educationOptions.map((item) => (
              <option key={item} value={item}>
                {t(`volunteerStepOne.options.${educationLabels[item] || "other"}`)}
              </option>
            ))}
          </select>

          {errors.education && (
            <small className="vol-error">{errors.education}</small>
          )}
        </div>

        {form.education === "Digər" && (
          <VolunteerFormField
            label={t("volunteerStepOne.fields.educationOther")}
            name="educationOther"
            value={form.educationOther}
            onChange={updateField}
            error={errors.educationOther}
            placeholder={t("volunteerStepOne.placeholders.educationOther")}
          />
        )}

        {renderInput("institution", "institution", "institution")}

        {renderInput("specialty", "specialty", "specialty")}
      </div>
    </div>
  );
}

export default VolunteerStepOne;
