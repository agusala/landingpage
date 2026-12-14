import { useLanguage } from "../language";
import type { CSSProperties, ComponentType } from "react";
import {
  FaReact,
  FaJs,
  FaWordpress,
  FaPhp,
  FaHtml5,
  FaCss3Alt,
  FaAws,
  FaDocker,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";
import {
  SiTypescript,
  SiWoocommerce,
  SiElementor,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiPostman,
  SiSwagger,
} from "react-icons/si";

type Skill = {
  name: string;
  Icon: ComponentType;
  color: string; // color de marca (se ve en hover)
};

const skills: Skill[] = [
  { name: "React", Icon: FaReact, color: "#61DAFB" },
  { name: "Typescript", Icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", Icon: FaJs, color: "#F7DF1E" },
  { name: "WordPress", Icon: FaWordpress, color: "#21759B" },
  { name: "WooCommerce", Icon: SiWoocommerce, color: "#96588A" },
  { name: "Elementor", Icon: SiElementor, color: "#D30C5C" },
  { name: "PHP", Icon: FaPhp, color: "#777BB4" },
  { name: "HTML5", Icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: FaCss3Alt, color: "#1572B6" },
  { name: "AWS", Icon: FaAws, color: "#FF9900" },
  { name: "Docker", Icon: FaDocker, color: "#2496ED" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Node.js", Icon: FaNodeJs, color: "#5FA04E" },
  { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
  { name: "Swagger", Icon: SiSwagger, color: "#85EA2D" },
  { name: "Python", Icon: FaPython, color: "#3776AB" },
];

function Skills() {
  const t = useLanguage();
  return (
    <section id="habilidades">

      <div>

        <p>{t("Tecnologías", "Technologies")}</p>

        <h2>
          {t("Herramientas que utilizo", "Tools I use")}
        </h2>

      </div>

      <div className="skills-grid" data-aos="fade-up">
        {skills.map(({ name, Icon, color }) => (
          <div
            key={name}
            className="skill-card" role="img" aria-label={name} title={name}
            style={{ "--brand": color } as CSSProperties}
          >
            <div className="skill-icon">
              <Icon />
            </div>
            <p className="skill-name" hidden>{name}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
