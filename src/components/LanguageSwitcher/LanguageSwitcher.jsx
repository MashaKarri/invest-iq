import { useEffect, useState } from "react";

import loadTranslate from "../../translations/translate";

import { LanguageSelect } from "./LanguageSwitcher.styled";

const languages = [
  { value: "ukrainian", label: "Українська" },
  { value: "english", label: "English" },
  { value: "polish", label: "Polski" },
  { value: "deutsch", label: "Deutsch" },
  { value: "french", label: "Français" },
  { value: "spanish", label: "Español" },
  { value: "italian", label: "Italiano" },
  { value: "portuguese", label: "Português" },
  { value: "turkish", label: "Türkçe" },
  { value: "japanese", label: "日本語" },
  { value: "korean", label: "한국어" },
  { value: "arabic", label: "العربية" },
];

function LanguageSwitcher() {
  const [selectedLanguage, setSelectedLanguage] = useState(
    () => localStorage.getItem("investiq-language") || "ukrainian",
  );

  useEffect(() => {
    const savedLanguage =
      localStorage.getItem("investiq-language") || "ukrainian";

    loadTranslate()
      .then((translator) => {
        if (savedLanguage !== "ukrainian") {
          translator.changeLanguage(savedLanguage);
        }
      })
      .catch((error) => {
        console.error("Translation initialization error:", error);
      });
  }, []);

  const handleLanguageChange = async (event) => {
    const language = event.target.value;

    setSelectedLanguage(language);
    localStorage.setItem("investiq-language", language);

    try {
      const translator = await loadTranslate();
      translator.changeLanguage(language);
    } catch (error) {
      console.error("Language change error:", error);
    }
  };

  return (
    <LanguageSelect
      value={selectedLanguage}
      onChange={handleLanguageChange}
      aria-label="Select language"
    >
      {languages.map((language) => (
        <option key={language.value} value={language.value}>
          {language.label}
        </option>
      ))}
    </LanguageSelect>
  );
}

export default LanguageSwitcher;
