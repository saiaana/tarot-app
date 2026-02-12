import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { DEFAULT_LANGUAGE } from "../constants/languages";

export function useLanguage() {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState(
    i18n.language || DEFAULT_LANGUAGE
  );

  useEffect(() => {
    const handleLanguageChange = (lng) => {
      setLanguage(lng);
    };

    i18n.on("languageChanged", handleLanguageChange);

    return () => {
      i18n.off("languageChanged", handleLanguageChange);
    };
  }, [i18n]);

  const changeLanguage = (newLang) => {
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
  };

  return {
    language,
    changeLanguage,
  };
}
