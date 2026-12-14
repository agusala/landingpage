import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useLanguage } from "../language";
function Hero() {
  const t = useLanguage();
  return (
    <section id="inicio">
      <div className="hero-grid">

        <div className="hero-content">

          <p>{t("Desarrollador Full Stack", "Full Stack Developer")}</p>
          <h1>Agustín <span>Sala</span></h1>
          <p>
            {t("Creo aplicaciones web y tiendas online. Integro catálogos, pedidos e inventarios para que puedas gestionar tu negocio desde un solo lugar.",
              "I build web apps and online stores. I connect catalogs, orders and inventory so you can manage your business in one place.")}
          </p>
          <div className="hero-actions">
            <a href="#proyectos">
              {t("Ver proyectos", "View my work")}
            </a>

            <a href="#contacto">
              {t("Contactarme", "Get in touch")}
            </a>
          </div>

          <div className="hero-profiles">
            <a href="https://github.com/agusala" target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
            <a href="https://linkedin.com/in/agustin-sala-39bb571a0" target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
          </div>
        </div>

        <div className="hero-photo">
          <div className="hero-photo-glow" />
          <div className="hero-photo-frame">
            <img
              alt="Agustín Sala" src="/images/yo1-864.webp"
              srcSet="/images/yo1-432.webp 432w, /images/yo1-864.webp 864w"
              sizes="(max-width: 768px) 160px, 360px"
              width="864" height="1296" fetchPriority="high"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
