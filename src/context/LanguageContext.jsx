
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import az from "../translations/az.json";
import en from "../translations/en.json";

const LANGUAGE_KEY = "ecohub_language";

const translations = { az, en };

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem(LANGUAGE_KEY) || "az";
  });

  useEffect(() => {
    localStorage.setItem(LANGUAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (newLanguage) => {
    if (newLanguage === "az" || newLanguage === "en") {
      setLanguage(newLanguage);
    }
  };

  const t = (key) => {
    const value = key.split(".").reduce(
      (object, part) => object?.[part],
      translations[language]
    );

    return value ?? key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: changeLanguage,
        changeLanguage,
        isAz: language === "az",
        isEn: language === "en",
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
};
