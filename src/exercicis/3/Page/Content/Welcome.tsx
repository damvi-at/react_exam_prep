import { useContext } from "react";
import { LanguageContext } from "../../LanguageContext";
import { Translations } from "../../Translations";

export default function Welcome() {
  const { language } = useContext(LanguageContext);

  return <p>{Translations[language].welcome}</p>;
}
