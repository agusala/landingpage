import { useLanguage } from "../language";
import { education } from "../data/education";

function Education() {
  const t = useLanguage();
  return (
    <section id="formacion">

      <div>
        <p>{t("Formación", "Education")}</p>

        <h2>
          {t("Educación y certificaciones", "Education and certifications")}
        </h2>

        <p>
          {t("Mi camino de formación como desarrollador, en constante actualización.", "How I keep learning and growing as a developer.")}
        </p>
      </div>

      <div className="education-grid">
        {education.map((item) => (
          <article
            key={item.title + item.institution}
            className="education-card"
          >
            <span
              className={
                item.status === "En curso"
                  ? "education-status is-progress"
                  : "education-status"
              }
            >
              {t(item.status, item.status === "En curso" ? "In progress" : "Completed")}
            </span>

            <h3>{t(item.title, item.titleEn)}</h3>

            <p className="education-institution">{item.institution}</p>
            <p className="education-period">{t(item.period, item.period.replace("Actualidad", "Present"))}</p>
            <p className="education-description">{t(item.description, item.descriptionEn)}</p>
          </article>
        ))}
      </div>

    </section>
  );
}

export default Education;
