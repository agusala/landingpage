import { useLanguage } from "../language";
function Hero() {
  const t = useLanguage();
  return (
    <section id="inicio">
      <div className="hero-grid">

        <div className="hero-content">

          <p>{t("Hola, soy Agustín", "Hi, I’m Agustín")}</p>

          <h1>
            {t("Desarrollo sitios web", "I build websites")}
            <br />
            {t("y experiencias digitales", "and digital experiences")}
            <br />
            {t("de alto impacto.", "that make an impact.")}
          </h1>

          <p>
           {t("Transformo ideas en aplicaciones web, tiendas online y sitios modernos. Código limpio, alto rendimiento y soluciones pensadas para hacer crecer tu proyecto.", "I turn ideas into web apps, online stores and modern websites. I focus on clean code, fast performance and solutions that help your business grow.")}
          </p>

          <div className="hero-actions">
            <a href="#proyectos">
              {t("Ver mis proyectos", "View my work")}
            </a>

            <a href="#contacto">
              {t("Contactarme", "Get in touch")}
            </a>
          </div>

        </div>

        <div className="hero-photo">
          <div className="hero-photo-glow" />
          <div className="hero-photo-frame">
            <img
              alt="Agustín Sala" src="/images/yo1.png"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
