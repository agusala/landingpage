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
    descriptionEn: "A veterinary product catalog built with WooCommerce, with country-specific access.",
    description: "Catálogo de productos veterinarios con WooCommerce y acceso por país.",
    technologies: [
      "WordPress",
      "WooCommerce",
      "Elementor",
      "PHP",
    ],
    image: "/images/john-martin.jpg",
    url: "https://laboratoriojohnmartin.com",
  },
  {
    title: "LiuGong Córdoba",
    type: "WordPress",
    descriptionEn: "A machinery website for LiuGong Córdoba with product search and an equipment catalog.",
    description: "Sitio de maquinaria para LiuGong Córdoba con buscador de productos y catálogo de equipos.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
    ],
    image: "/images/liugong.jpg",
    url: "https://liugongcordoba.com.ar/",
  },
  {
    title: "JR Auto Electric",
    type: "WordPress",
    descriptionEn: "An integration for managing documents, inventory, customer accounts and orders on the JR Auto Electric site.",
    description: "Integración de documentos, inventario, cuentas de clientes y pedidos en el sitio de JR Auto Electric.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
      "PHP",
    ],
    image: "/images/jr-auto.jpg",
    url: "https://jrautoelectric.com.ar/",
  },
  {
    title: "Supermercado Caracol",
    type: "WordPress",
    descriptionEn: "Store locations, products and WhatsApp inquiries in one supermarket website.",
    description: "Acceso a sucursales, productos y consultas por WhatsApp desde la web del supermercado.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
    ],
    image: "/images/caracol.jpg",
    url: "https://www.supercaracol.com.ar/",
  },
  {
    title: "Grivel Aberturas",
    type: "WordPress",
    descriptionEn: "A showcase for PVC and aluminum windows and doors with a direct quote request option.",
    description: "Presentación de aberturas de PVC y aluminio con acceso directo a solicitudes de cotización.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
      "PHP",
    ],
    image: "/images/grivel.jpg",
    url: "https://grivelaberturas.com.ar/",
  },
  {
    title: "Abercor",
    type: "WordPress",
    descriptionEn: "A project gallery and product search for exploring Abercor windows and doors.",
    description: "Galería de obras y buscador de productos para explorar las aberturas de Abercor.",
    technologies: [
      "WordPress",
      "Elementor",
      "CSS",
    ],
    image: "/images/abercor.jpg",
    url: "https://abercor.com.ar/",
  },

];
