import { useEffect, useRef, useState } from "react";
import { useLanguage, selectLanguage } from "../language";
function Navbar() {
  const t = useLanguage();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 769px)");
    const close = () => setOpen(false);
    function outside(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <nav ref={nav} aria-label={t("Principal", "Main")}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onClick={event => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}>
      <div className="navbar-container">

        <a href="#inicio" className="navbar-logo">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/programmer-still.webp" />
            <img src="/programmer.webp" width="70" height="70" alt={t("Inicio", "Home")} />
          </picture>
        </a>

        <button type="button" ref={toggle} className="menu-toggle"
          aria-expanded={open} aria-controls="site-links"
          aria-label={open ? t("Cerrar menú", "Close menu") : t("Abrir menú", "Open menu")}
          onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <div id="site-links" className={open ? "navbar-links is-open" : "navbar-links"}>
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
