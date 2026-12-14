import { useLanguage } from "../language";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/proyect";

function Projects() {
  const t = useLanguage();
  return (
    <section id="proyectos">

      <div>

        <p>Portfolio</p>

        <h2>
          {t("Mis proyectos", "My projects")}
        </h2>

        <p>
          {t("Desde catálogos de productos hasta sistemas de gestión integrados en WordPress.", "From product catalogs to business tools integrated into WordPress.")}
        </p>

      </div>

      <div>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            index={index + 1}
            {...project}
            description={t(project.description, project.descriptionEn)}
          />
        ))}
      </div>

    </section>
  );
}

export default Projects;
