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
          {t("Una selección de sitios web y aplicaciones que he desarrollado.", "A selection of websites and applications I’ve built.")}
        </p>

      </div>
       <div>


        <h2 style={{ fontSize:"20px", marginBottom: "2rem" }}>
        WordPress
        </h2>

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
