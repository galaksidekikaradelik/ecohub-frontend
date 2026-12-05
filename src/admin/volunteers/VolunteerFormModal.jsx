
import React from "react";
import { Plus, X, Save } from "lucide-react";

function VolunteerFormModal({
  isOpen,
  volunteerForm,
  teams,
  savingVolunteer,
  editingVolunteer,
  onInputChange,
  onClose,
  onSubmit,
}) {
  if (!isOpen) return null;

  const input = (name, label, options = {}) => (
    <div
      className={`admin-form-group ${
        options.fullWidth ? "full-width" : ""
      }`}
    >
      <label htmlFor={name}>
        {label}
        {options.required && <span> *</span>}
      </label>

      <input
        id={name}
        name={name}
        type={options.type || "text"}
        className="admin-input"
        placeholder={options.placeholder || ""}
        value={volunteerForm[name] ?? ""}
        onChange={onInputChange}
        required={Boolean(options.required)}
      />
    </div>
  );

  const textarea = (name, label, options = {}) => (
    <div
      className={`admin-form-group ${
        options.fullWidth ? "full-width" : ""
      }`}
    >
      <label htmlFor={name}>{label}</label>

      <textarea
        id={name}
        name={name}
        className="admin-input"
        rows={options.rows || 3}
        placeholder={options.placeholder || ""}
        value={volunteerForm[name] ?? ""}
        onChange={onInputChange}
      />
    </div>
  );

  return (
    <div
      className="admin-volunteer-modal-overlay"
      onClick={onClose}
    >
      <div
        className="admin-volunteer-modal"
        style={{ maxWidth: "850px", width: "95%" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="admin-volunteer-modal-header">
          <div>
            <h2>
              {editingVolunteer
                ? "Könüllü məlumatlarını redaktə et"
                : "Yeni könüllü əlavə et"}
            </h2>

            <p>
              {editingVolunteer
                ? "Məlumatları dəyiş və yadda saxla."
                : "Könüllünün məlumatlarını daxil et."}
            </p>
          </div>

          <button
            type="button"
            className="admin-volunteer-modal-close"
            onClick={onClose}
            disabled={savingVolunteer}
            aria-label="Modalı bağla"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div
            className="admin-volunteer-modal-body"
            style={{
              maxHeight: "65vh",
              overflowY: "auto",
            }}
          >
            <h3>Şəxsi məlumatlar</h3>

            <div className="admin-form-grid">
              {input("firstName", "Ad", { required: true })}
              {input("lastName", "Soyad", { required: true })}
              {input("fatherName", "Ata adı")}
              {input("gender", "Cins")}
              {input("birthDate", "Doğum tarixi", {
                type: "date",
                required: true,
              })}
              {input("citizenship", "Vətəndaşlıq")}
              {input("citizenshipOther", "Digər vətəndaşlıq")}
            </div>

            <h3 style={{ marginTop: "22px" }}>
              Əlaqə məlumatları
            </h3>

            <div className="admin-form-grid">
              {input("email", "E-poçt", {
                type: "email",
                required: true,
              })}
              {input("phone", "Telefon")}
              {input("address", "Ünvan", {
                fullWidth: true,
              })}
            </div>

            <h3 style={{ marginTop: "22px" }}>
              Təhsil və bacarıqlar
            </h3>

            <div className="admin-form-grid">
              {input("education", "Təhsil")}
              {input("educationOther", "Digər təhsil məlumatı")}
              {input("institution", "Təhsil müəssisəsi")}
              {input("specialty", "İxtisas")}
              {input("languages", "Dillər")}
              {input("computerSkills", "Kompüter bacarıqları")}
              {input("canva", "Canva bacarığı")}
            </div>

            <h3 style={{ marginTop: "22px" }}>
              Maraqlar və təcrübə
            </h3>

            <div className="admin-form-grid">
              {textarea("interests", "Maraqlar", {
                fullWidth: true,
                placeholder: "Maraqları vergül və ya yeni sətirlə ayır.",
              })}

              {input("interestOther", "Digər maraqlar")}

              {textarea("experience", "Təcrübə")}

              {textarea("expectations", "Gözləntilər", {
                fullWidth: true,
              })}
            </div>

            <h3 style={{ marginTop: "22px" }}>
              Sosial şəbəkələr və komanda
            </h3>

            <div className="admin-form-grid">
              {input("instagram", "Instagram")}
              {input("facebook", "Facebook")}
              {input("linkedin", "LinkedIn")}

              <div className="admin-form-group">
                <label htmlFor="teamId">Komanda</label>

                <select
                  id="teamId"
                  name="teamId"
                  className="admin-select"
                  value={volunteerForm.teamId ?? ""}
                  onChange={onInputChange}
                >
                  <option value="">Komanda seçilməyib</option>

                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>

              {textarea("extraNotes", "Əlavə qeydlər", {
                fullWidth: true,
              })}
            </div>
          </div>

          <div className="admin-volunteer-modal-footer">
            <button
              type="button"
              className="admin-volunteer-cancel-btn"
              onClick={onClose}
              disabled={savingVolunteer}
            >
              Ləğv et
            </button>

            <button
              type="submit"
              className="admin-primary-btn"
              disabled={savingVolunteer}
            >
              {editingVolunteer ? (
                <Save size={18} />
              ) : (
                <Plus size={18} />
              )}

              {savingVolunteer
                ? "Yadda saxlanılır..."
                : editingVolunteer
                  ? "Dəyişiklikləri yadda saxla"
                  : "Könüllünü əlavə et"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VolunteerFormModal;
