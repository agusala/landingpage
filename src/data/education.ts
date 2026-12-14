export interface EducationItem {
  title: string;
  titleEn: string;
  institution: string;
  period: string;
  status: "En curso" | "Finalizado";
  description: string;
  descriptionEn: string;
}


export const education: EducationItem[] = [
  {
    title: "Desarrollador de Software",
    titleEn: "Software Developer",
    institution: "ISP - Instituto Superior PASCAL",
    period: "2025 - Actualidad",
    status: "En curso",
    descriptionEn: "Training in programming, data structures, databases and software development.",
    description:
      "Formación integral en programación, estructuras de datos, bases de datos y desarrollo de software.",
  },
  {
    title: "Diplomatura en Desarrollo Full Stack",
    titleEn: "Diploma in Full Stack Development",
    institution: "UTN - Universidad Tecnológica Nacional",
    period: "2021 - 2022",
    status: "Finalizado",
    descriptionEn: "Building full-stack web applications using good engineering practices.",
    description:
      "Desarrollo de aplicaciones web completas, del frontend al backend, buenas prácticas.",
  },
  {
    title: "Diplomatura en Desarrollo Full Stack",
    titleEn: "Diploma in Full Stack Development",
    institution: "UBP - Universidad Blas Pascal",
    period: "2025 - 2026",
    status: "Finalizado",
    descriptionEn: "Advanced application architecture, REST APIs and relational and non-relational databases.",
    description:
      "Profundización en arquitectura de aplicaciones, APIs REST y bases de datos relacionales y no relacionales.",
  },
];
