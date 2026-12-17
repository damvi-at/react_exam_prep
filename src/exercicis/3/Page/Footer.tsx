import { useContext } from "react";
import { Translations } from "../Translations";
import { LanguageContext } from "../LanguageContext";

export default function Footer() {
  const { language } = useContext(LanguageContext);

  return <footer>{Translations[language].footer}</footer>;
}
