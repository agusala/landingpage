import { useState } from "react";
import { useLanguage } from "../language";
import type { Project } from "../data/proyect";

function ProjectCard({ index, title, description, technologies, image, url }: Project & { index: number }) {
  const t = useLanguage();
  const [live, setLive] = useState(false);

  return (
    <article>
      <div className="project-preview-wrapper">
        {live ? (
          <iframe src={url} sandbox="allow-scripts" referrerPolicy="no-referrer"
            title={t("Vista previa de ", "Preview of ") + title} tabIndex={-1} />
        ) : (
          <img src={image} alt="" width="1280" height="800" loading="lazy" decoding="async" />
        )}
        <button type="button" className="preview-toggle" aria-pressed={live}
          aria-label={t("Vista en vivo de ", "Live preview of ") + title}
          onClick={() => setLive(!live)}>
          {live ? t("Volver a captura", "Show screenshot") : t("Vista en vivo", "Live preview")}
        </button>
      </div>
      <div>
        <span className="project-domain">{String(index).padStart(2, "0")} / {new URL(url).hostname.replace(/^www\./, "")}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div>
          {technologies.map(technology => <span key={technology}>{technology}</span>)}
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer"
          aria-label={t("Ver proyecto", "View project") + " · " + title}>
          {t("Ver proyecto", "View project")}
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
