import { useContext, type ChangeEvent } from "react";
import { LanguageContext } from "../LanguageContext";
import { Translations } from "../Translations";

export default function Header() {
  const { language, setLanguage } = useContext(LanguageContext);

  function handleOnChange(e: ChangeEvent<HTMLSelectElement>) {
    setLanguage(e.target.value as "en" | "es" | "ca");
  }

  return (
    <>
      <h1>{Translations[language].title}</h1>
      <select name="" id="" onChange={handleOnChange} defaultValue={language}>
        <option value="es">es</option>
        <option value="en">en</option>
        <option value="ca">ca</option>
      </select>
    </>
  );
}
