import { useLanguage, selectLanguage } from "../language";
function Navbar() {
  const t = useLanguage();
  return (
    <nav>
      <div className="navbar-container">

        <a href="#inicio" className="navbar-logo">
          <img src="/programmer.gif" alt={t("Inicio", "Home")} />
        </a>

        <div className="navbar-links">
          <a href="#inicio">{t("Inicio", "Home")}</a>
          <a href="#sobre-mi">{t("Sobre mí", "About me")}</a>
          <a href="#formacion">{t("Formación", "Education")}</a>
          <a href="#proyectos">{t("Proyectos", "Projects")}</a>
          <a href="#habilidades">{t("Habilidades", "Skills")}</a>
          <a href="#contacto">{t("Contacto", "Contact")}</a>
        </div>
        <div className="language-picker" role="group" aria-label={t("Idioma", "Language")}>
          {(["es", "en"] as const).map(code => (
            <button key={code} type="button" lang={code}
              aria-label={code === "es" ? "Español" : "English"}
              aria-pressed={t("es", "en") === code}
              onClick={() => selectLanguage(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
