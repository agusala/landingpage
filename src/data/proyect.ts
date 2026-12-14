export interface Project {
  title: string;
  type: string;
  description: string;
  descriptionEn: string;
  technologies: string[];
  image: string;
  url: string;
}

export const projects: Project[] = [
  {
    title: "Laboratorio John Martin",
    type: "WordPress",
    descriptionEn: "A custom website with a product catalog.",
    description:
      "Desarrollo y personalización de sitio web con catálogo de productos.",
    technologies: [
      "WordPress",
      "WooCommerce",
      "Elementor",
      "PHP",
    ],
    image: "/images/john-martin.jpg",
    url: "https://laboratoriojohnmartin.com",
  },    {
    title: "Liugong Córdoba",
    type: "WordPress",
    descriptionEn: "A custom website.",
    description:
      "Sitio web personalizado.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
    ],
    image: "/images/proyecto-2.jpg",
    url: "https://liugongcordoba.com.ar/",
  },


  {
    title: "JR Auto Electric",
    type: "WordPress",
    descriptionEn: "A website integrated with a tailored system for documents, inventory, customer accounts and orders.",
    description:
      "Sitio web integrado con un sistema a medida para gestionar documentos, inventario, cuentas de clientes y pedidos.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
      "PHP",
    ],
    image: "/images/proyecto-2.jpg",
    url: "https://jrautoelectric.com.ar/",
  },
    {
    title: "Supermercado Caracol",
    type: "WordPress",
    descriptionEn: "A custom website.",
    description:
      "Sitio web personalizado.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
    ],
    image: "/images/proyecto-2.jpg",
    url: "https://www.supercaracol.com.ar/",
  },
   {
    title: "Grivelaberturas",
    type: "WordPress",
    descriptionEn: "A custom website.",
    description:
      "Sitio web personalizado.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
      "PHP",
    ],
    image: "/images/proyecto-2.jpg",
    url: "https://grivelaberturas.com.ar/",
  },
   {
    title: "Abercor",
    type: "WordPress",
    descriptionEn: "A custom website.",
    description:
      "Sitio web personalizado.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
    ],
    image: "/images/proyecto-2.jpg",
    url: "https://abercor.com.ar/",
  },

];
