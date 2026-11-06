
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sprout,
} from "lucide-react";

import "../style/page/volunteers.css";

const initialForm = {
  firstName: "",
  lastName: "",
  fatherName: "",
  gender: "",
  birthDate: "",
  email: "",
  phone: "",
  address: "",
  citizenship: "Azərbaycanlı",
  citizenshipOther: "",
  education: "",
  educationOther: "",
  institution: "",
  specialty: "",

  languages: "",
  computerSkills: "",
  canva: "",
  interests: [],
  interestOther: "",
  experience: "",
  expectations: "",
  instagram: "",
  facebook: "",
  linkedin: "",
  extraNotes: "",
};

const interestOptions = [
  "Layihələrin idarəolunması",
  "Məzmunların yazılması, hazırlanması",
  "Videolarda çıxış etmək",
];

function Volunteers() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const toggleInterest = (value) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(value)
        ? prev.interests.filter((item) => item !== value)
        : [...prev.interests, value],
    }));

    setErrors((prev) => ({ ...prev, interests: "" }));
  };

  const validateStepOne = () => {
    const newErrors = {};
    const requiredFields = [
      "firstName",
      "lastName",
      "fatherName",
      "gender",
      "birthDate",
      "email",
      "phone",
      "address",
      "citizenship",
      "education",
      "institution",
      "specialty",
    ];

    requiredFields.forEach((field) => {
      if (!String(form[field]).trim()) {
        newErrors[field] = "Bu xana mütləq doldurulmalıdır.";
      }
    });

    if (
      form.email &&
      !/^[^\s@]+@gmail\.com$/i.test(form.email.trim())
    ) {
      newErrors.email = "Yalnız Gmail ünvanı qəbul olunur.";
    }

    if (
      form.citizenship === "Digər" &&
      !form.citizenshipOther.trim()
    ) {
      newErrors.citizenshipOther = "Vətəndaşlığınızı qeyd edin.";
    }

    if (
      form.education === "Digər" &&
      !form.educationOther.trim()
    ) {
      newErrors.educationOther = "Təhsil səviyyənizi qeyd edin.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const validateStepTwo = () => {
    const newErrors = {};
    const requiredFields = [
      "languages",
      "computerSkills",
      "canva",
      "experience",
      "expectations",
      "extraNotes",
    ];

    requiredFields.forEach((field) => {
      if (!String(form[field]).trim()) {
        newErrors[field] = "Bu xana mütləq doldurulmalıdır.";
      }
    });

    if (form.interests.length === 0 && !form.interestOther.trim()) {
      newErrors.interests = "Ən azı bir sahə seçin və ya Digər bölməsini doldurun.";
    }

    const socialLinks = [
      form.instagram,
      form.facebook,
      form.linkedin,
    ].filter((item) => item.trim());

    if (socialLinks.length === 0) {
      newErrors.social = "Ən azı bir sosial media linki daxil edin.";
    } else {
      socialLinks.forEach((link) => {
        try {
          const url = new URL(link);
          if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid URL");
          }
        } catch {
          newErrors.social = "Sosial media linklərini düzgün daxil edin (https:// ilə).";
        }
      });
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const goToNextStep = () => {
    if (validateStepOne()) {
      setStep(2);
      setErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToPreviousStep = () => {
    setStep(1);
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateStepTwo()) return;

    // Backend inteqrasiyası növbəti mərhələdə əlavə olunacaq.
    console.log("Könüllü qeydiyyat məlumatları:", form);

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderInput = (
    label,
    name,
    placeholder,
    type = "text"
  ) => (
    <div className="vol-field">
      <label htmlFor={name}>
        {label} <span>*</span>
      </label>

      <input
        id={name}
        type={type}
        value={form[name]}
        onChange={(e) => updateField(name, e.target.value)}
        placeholder={placeholder}
        required
      />

      {errors[name] && (
        <small className="vol-error">{errors[name]}</small>
      )}
    </div>
  );

  const renderTextarea = (label, name, placeholder, required = true) => (
    <div className="vol-field vol-field-full">
      <label htmlFor={name}>
        {label} {required && <span>*</span>}
      </label>

      <textarea
        id={name}
        rows="4"
        value={form[name]}
        onChange={(e) => updateField(name, e.target.value)}
        placeholder={placeholder}
        required={required}
      />

      {errors[name] && (
        <small className="vol-error">{errors[name]}</small>
      )}
    </div>
  );

  if (submitted) {
    return (
      <main className="volunteers-page">
        <section className="vol-success">
          <div className="vol-success-icon">
            <CheckCircle2 size={48} />
          </div>

          <h1>Müraciətiniz hazırdır!</h1>

          <p>
            Könüllü qeydiyyat məlumatlarınız qəbul edildi.
            Backend inteqrasiyası tamamlandıqdan sonra müraciətiniz
            verilənlər bazasına göndəriləcək.
          </p>

          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setStep(1);
              setErrors({});
              setSubmitted(false);
            }}
          >
            Yeni qeydiyyat
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="volunteers-page">

      {/* HERO */}
      <section className="vol-hero">
        <div className="vol-hero-content" data-aos="fade-up">
          

          <h1>
            Dəyişimin bir
            <br />
            <span>parçası ol!</span>
          </h1>

          <p>
            Daha yaşıl gələcək üçün bizimlə birlikdə addımla.
            Könüllülər komandamıza qoşul və ekoloji dəyişimin
            bir hissəsinə çevril.
          </p>

          <a href="#volunteer-form" className="vol-hero-button">
            Qeydiyyatdan keç
            <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* REGISTRATION FORM */}
      <section className="vol-form-section" id="volunteer-form">
        <div className="vol-container">

          <div className="vol-section-heading" data-aos="fade-up">
            <span>KÖNÜLLÜ QEYDİYYATI</span>
            <h2>Komandamıza qoşul</h2>
            <p>
              Qeydiyyat formasını iki addımda tamamlayaraq
              EcoHub könüllüsü olmaq üçün müraciət et.
            </p>
          </div>

          <div className="vol-form-card">

            {/* PROGRESS */}
            <div className="vol-progress">
              <div className="vol-progress-steps">

                <div className={`vol-progress-step ${step >= 1 ? "active" : ""}`}>
                  <span className="vol-step-number">
                    {step > 1 ? <CheckCircle2 size={20} /> : "01"}
                  </span>

                  <div>
                    <strong>Şəxsi məlumatlar</strong>
                    <small>Birinci addım</small>
                  </div>
                </div>

                <div className={`vol-progress-step ${step >= 2 ? "active" : ""}`}>
                  <span className="vol-step-number">02</span>

                  <div>
                    <strong>Bacarıqlar və maraqlar</strong>
                    <small>İkinci addım</small>
                  </div>
                </div>

              </div>

              <div className="vol-progress-track">
                <div
                  className={`vol-progress-fill ${step === 2 ? "complete" : ""}`}
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>

              {step === 1 && (
                <div className="vol-form-content">
                  <div className="vol-form-title">
                    <span>01 / 02</span>
                    <h3>Şəxsi məlumatlar</h3>
                    <p>Özünüz haqqında məlumatları daxil edin.</p>
                  </div>

                  <div className="vol-form-grid">

                    {renderInput("Adınız", "firstName", "Adınızı daxil edin")}
                    {renderInput("Soyadınız", "lastName", "Soyadınızı daxil edin")}
                    {renderInput("Ata adınız", "fatherName", "Ata adınızı daxil edin")}

                    <div className="vol-field">
                      <label>Cinsiniz <span>*</span></label>

                      <div className="vol-radio-group">
                        {["Qadın", "Kişi"].map((item) => (
                          <label className="vol-choice" key={item}>
                            <input
                              type="radio"
                              name="gender"
                              value={item}
                              checked={form.gender === item}
                              onChange={() => updateField("gender", item)}
                            />
                            <span>{item}</span>
                          </label>
                        ))}
                      </div>

                      {errors.gender && (
                        <small className="vol-error">{errors.gender}</small>
                      )}
                    </div>

                    {renderInput("Təvəllüd", "birthDate", "", "date")}

                    {renderInput(
                      "E-mail (yalnız Gmail)",
                      "email",
                      "example@gmail.com",
                      "email"
                    )}

                    {renderInput(
                      "Əlaqə nömrəniz",
                      "phone",
                      "+994 XX XXX XX XX",
                      "tel"
                    )}

                    <div className="vol-field vol-field-full">
                      <label htmlFor="address">
                        Faktiki yaşayış ünvanı <span>*</span>
                      </label>

                      <input
                        id="address"
                        value={form.address}
                        onChange={(e) => updateField("address", e.target.value)}
                        placeholder="Yaşadığınız ünvanı daxil edin"
                      />

                      {errors.address && (
                        <small className="vol-error">{errors.address}</small>
                      )}
                    </div>

                    <div className="vol-field">
                      <label htmlFor="citizenship">
                        Vətəndaşlığınız <span>*</span>
                      </label>

                      <select
                        id="citizenship"
                        value={form.citizenship}
                        onChange={(e) => updateField("citizenship", e.target.value)}
                      >
                        <option value="Azərbaycanlı">Azərbaycanlı</option>
                        <option value="Digər">Digər</option>
                      </select>

                      {errors.citizenship && (
                        <small className="vol-error">{errors.citizenship}</small>
                      )}
                    </div>

                    {form.citizenship === "Digər" && (
                      <div className="vol-field">
                        <label htmlFor="citizenshipOther">
                          Vətəndaşlığınızı qeyd edin <span>*</span>
                        </label>

                        <input
                          id="citizenshipOther"
                          value={form.citizenshipOther}
                          onChange={(e) => updateField("citizenshipOther", e.target.value)}
                          placeholder="Vətəndaşlıq"
                        />

                        {errors.citizenshipOther && (
                          <small className="vol-error">{errors.citizenshipOther}</small>
                        )}
                      </div>
                    )}

                    <div className="vol-field">
                      <label htmlFor="education">
                        Təhsiliniz <span>*</span>
                      </label>

                      <select
                        id="education"
                        value={form.education}
                        onChange={(e) => updateField("education", e.target.value)}
                      >
                        <option value="">Təhsil səviyyəsini seçin</option>
                        <option>Natamam orta</option>
                        <option>Tam orta</option>
                        <option>Orta-ixtisas</option>
                        <option>Bakalavr</option>
                        <option>Magistr</option>
                        <option>Digər</option>
                      </select>

                      {errors.education && (
                        <small className="vol-error">{errors.education}</small>
                      )}
                    </div>

                    {form.education === "Digər" && (
                      <div className="vol-field">
                        <label htmlFor="educationOther">
                          Digər təhsil səviyyəsi <span>*</span>
                        </label>

                        <input
                          id="educationOther"
                          value={form.educationOther}
                          onChange={(e) => updateField("educationOther", e.target.value)}
                          placeholder="Təhsil səviyyəniz"
                        />

                        {errors.educationOther && (
                          <small className="vol-error">{errors.educationOther}</small>
                        )}
                      </div>
                    )}

                    {renderInput(
                      "Təhsil aldığınız müəssisənin adı",
                      "institution",
                      "Müəssisənin adını daxil edin"
                    )}

                    {renderInput(
                      "İxtisasınız",
                      "specialty",
                      "İxtisasınızı daxil edin"
                    )}

                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="vol-form-content">
                  <div className="vol-form-title">
                    <span>02 / 02</span>
                    <h3>Bacarıqlar və maraqlar</h3>
                    <p>
                      Bacarıqlarınız və könüllülük gözləntiləriniz
                      haqqında məlumat verin.
                    </p>
                  </div>

                  <div className="vol-form-grid">

                    {renderTextarea(
                      "Dil biliyi (hansı dilləri, hansı səviyyədə bilirsiniz? A1–C2 arasında dəyərləndirin)",
                      "languages",
                      "Məsələn: Azərbaycan dili — C2, İngilis dili — B2, Rus dili — B1"
                    )}

                    {renderTextarea(
                      "Kompüter bacarığı barədə məlumat (hansı proqramları, hansı səviyyədə istifadə etməyi bacarırsınız?)",
                      "computerSkills",
                      "İstifadə etdiyiniz proqramları və səviyyənizi qeyd edin."
                    )}

                    <div className="vol-field vol-field-full">
                      <label>
                        Canva proqramı ilə işləməyi bacarırsınız? <span>*</span>
                      </label>

                      <div className="vol-radio-group">
                        {["Xeyr", "Orta səviyyə", "Yüksək səviyyə"].map((item) => (
                          <label className="vol-choice" key={item}>
                            <input
                              type="radio"
                              name="canva"
                              value={item}
                              checked={form.canva === item}
                              onChange={() => updateField("canva", item)}
                            />
                            <span>{item}</span>
                          </label>
                        ))}
                      </div>

                      {errors.canva && (
                        <small className="vol-error">{errors.canva}</small>
                      )}
                    </div>

                    <div className="vol-field vol-field-full">
                      <label>
                        Hansı sahədə könüllülük fəaliyyəti sizə maraqlıdır? <span>*</span>
                      </label>

                      <div className="vol-checkbox-group">
                        {interestOptions.map((item) => (
                          <label className="vol-choice" key={item}>
                            <input
                              type="checkbox"
                              checked={form.interests.includes(item)}
                              onChange={() => toggleInterest(item)}
                            />
                            <span>{item}</span>
                          </label>
                        ))}

                        <label className="vol-choice">
                          <input
                            type="checkbox"
                            checked={form.interests.includes("Digər")}
                            onChange={() => toggleInterest("Digər")}
                          />
                          <span>Digər</span>
                        </label>
                      </div>

                      {form.interests.includes("Digər") && (
                        <input
                          className="vol-other-input"
                          value={form.interestOther}
                          onChange={(e) => updateField("interestOther", e.target.value)}
                          placeholder="Maraqlı olduğunuz digər sahəni qeyd edin"
                        />
                      )}

                      {errors.interests && (
                        <small className="vol-error">{errors.interests}</small>
                      )}
                    </div>

                    {renderTextarea(
                      "İştirak etdiyiniz ekoloji kurslar, təlimlər və layihələr haqqında məlumat",
                      "experience",
                      "İştirak etdiyiniz kurslar, təlimlər və layihələri qeyd edin. Təcrübəniz yoxdursa, bunu da yaza bilərsiniz."
                    )}

                    {renderTextarea(
                      "Könüllülük proqramından gözləntiniz nədir?",
                      "expectations",
                      "Gözləntilərinizi bizimlə bölüşün."
                    )}

                    <div className="vol-field vol-field-full">
                      <label>
                        Sosial media hesablarınız (ən azı biri) <span>*</span>
                      </label>

                      <p className="vol-field-hint">
                        Facebook, Instagram və ya LinkedIn hesablarınızdan
                        ən azı birinin linkini daxil edin. Açıq profillərin
                        olması arzuolunandır.
                      </p>

                      <input
                        value={form.instagram}
                        onChange={(e) => updateField("instagram", e.target.value)}
                        placeholder="Instagram profil linki"
                        type="url"
                      />

                      <input
                        value={form.facebook}
                        onChange={(e) => updateField("facebook", e.target.value)}
                        placeholder="Facebook profil linki"
                        type="url"
                      />

                      <input
                        value={form.linkedin}
                        onChange={(e) => updateField("linkedin", e.target.value)}
                        placeholder="LinkedIn profil linki"
                        type="url"
                      />

                      {errors.social && (
                        <small className="vol-error">{errors.social}</small>
                      )}
                    </div>

                    {renderTextarea(
                      "Əlavə qeydləriniz varmı?",
                      "extraNotes",
                      "Əlavə etmək istədiyiniz məlumatları qeyd edin."
                    )}

                  </div>
                </div>
              )}

              {/* FORM BUTTONS */}
              <div className="vol-form-actions">

                {step === 2 && (
                  <button
                    type="button"
                    className="vol-back-button"
                    onClick={goToPreviousStep}
                  >
                    <ArrowLeft size={18} />
                    Geri
                  </button>
                )}

                {step === 1 ? (
                  <button
                    type="button"
                    className="vol-next-button"
                    onClick={goToNextStep}
                  >
                    Növbəti addım
                    <ArrowRight size={18} />
                  </button>
                ) : (
                  <button type="submit" className="vol-next-button">
                    Müraciəti göndər
                    <ArrowRight size={18} />
                  </button>
                )}

              </div>

            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Volunteers;
