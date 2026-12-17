import { useState } from "react";
import { LanguageContext } from "./LanguageContext";
import Page from "./Page/Page";
import type { Language } from "./types";

export default function Exercici3() {
  const [language, setLanguage] = useState<Language>("en");

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <Page />
    </LanguageContext.Provider>
  );
}
