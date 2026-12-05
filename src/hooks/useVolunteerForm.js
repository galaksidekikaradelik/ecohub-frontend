
import { useState } from "react";
import { submitVolunteerApplication } from "../services/volunteerService";
import { initialForm } from "../data/volunteerOptions";
import { useLanguage } from "./useLanguage";

function useVolunteerForm() {
  const { t } = useLanguage();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ ...initialForm });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const updateField = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      social: "",
    }));

    setSubmitError("");
  };

  const toggleInterest = (value) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(value)
        ? prev.interests.filter((item) => item !== value)
        : [...prev.interests, value],
    }));

    setErrors((prev) => ({
      ...prev,
      interests: "",
    }));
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
      if (!String(form[field] || "").trim()) {
        newErrors[field] = t("volunteerValidation.required");
      }
    });

    if (
      form.email &&
      !/^[^\s@]+@gmail\.com$/i.test(form.email.trim())
    ) {
      newErrors.email = t("volunteerValidation.gmail");
    }

    if (
      form.citizenship === "Digər" &&
      !form.citizenshipOther.trim()
    ) {
      newErrors.citizenshipOther = t("volunteerValidation.citizenship");
    }

    if (
      form.education === "Digər" &&
      !form.educationOther.trim()
    ) {
      newErrors.educationOther = t("volunteerValidation.education");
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
      if (!String(form[field] || "").trim()) {
        newErrors[field] = t("volunteerValidation.required");
      }
    });

    if (
      form.interests.length === 0 &&
      !form.interestOther.trim()
    ) {
      newErrors.interests = t("volunteerValidation.interest");
    }

    const socialLinks = [
      form.instagram,
      form.facebook,
      form.linkedin,
    ].filter((item) => item.trim());

    if (socialLinks.length === 0) {
      newErrors.social = t("volunteerValidation.socialRequired");
    } else {
      socialLinks.forEach((link) => {
        try {
          const url = new URL(link);

          if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid URL");
          }
        } catch {
          newErrors.social = t("volunteerValidation.socialInvalid");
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

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const goToPreviousStep = () => {
    setStep(1);
    setErrors({});
    setSubmitError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    if (!validateStepTwo()) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      const applicationData = {
        ...form,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        fatherName: form.fatherName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        citizenshipOther: form.citizenshipOther.trim(),
        educationOther: form.educationOther.trim(),
        institution: form.institution.trim(),
        specialty: form.specialty.trim(),
        languages: form.languages.trim(),
        computerSkills: form.computerSkills.trim(),
        experience: form.experience.trim(),
        expectations: form.expectations.trim(),
        interestOther: form.interestOther.trim(),
        instagram: form.instagram.trim(),
        facebook: form.facebook.trim(),
        linkedin: form.linkedin.trim(),
        extraNotes: form.extraNotes.trim(),
      };

      await submitVolunteerApplication(applicationData);

      setSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error("Könüllü müraciəti göndərilmədi:", error);

      const responseData = error.response?.data;

      setSubmitError(
        typeof responseData === "string"
          ? responseData
          : responseData?.message ||
              t("volunteerValidation.submitError")
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm({ ...initialForm });
    setStep(1);
    setErrors({});
    setSubmitError("");
    setSubmitted(false);
  };

  return {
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
  };
}

export default useVolunteerForm;
