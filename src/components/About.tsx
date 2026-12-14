import { useLanguage } from "../language";
function About() {
  const t = useLanguage();
  return (
    <section id="sobre-mi">

      <div className="about-grid">

        <div className="about-photo">
          <img
            alt="Agustín Sala" src="/images/yo2-864.webp"
            srcSet="/images/yo2-432.webp 432w, /images/yo2-864.webp 864w"
            sizes="(max-width: 1024px) 320px, 428px"
            width="864" height="576" loading="lazy" decoding="async"
          />
        </div>

        <div className="about-content">

          <p>{t("Sobre mí", "About me")}</p>

          <h2>
            {t("Desarrollo soluciones digitales a medida.", "I build custom digital solutions.")}
          </h2>

          <p>
{t("Soy desarrollador ", "I’m a ")}<strong>Full Stack</strong>
            {t(" y estudiante de Desarrollo de Software. Creo soluciones digitales modernas, funcionales y escalables con buenas prácticas de ingeniería.", " developer and software development student. I use sound engineering practices to build modern, practical solutions that scale.")}
          </p>
          <p>
            {t("Como freelance, trabajé en distintos proyectos adaptándome a las necesidades de cada cliente. Sigo mejorando mi inglés y aprendiendo nuevas tecnologías. Actualmente exploro la ", "As a freelancer, I’ve worked on a range of projects tailored to each client’s needs. I keep improving my English and learning new technologies. I’m currently exploring ")}
            <strong>{t("automatización de procesos", "process automation")}</strong>
            {t(" y el desarrollo de ", " and building ")}<strong>{t("agentes de IA", "AI agents")}</strong>.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;
