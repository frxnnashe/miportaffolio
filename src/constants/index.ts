import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  html,
  css,
  reactjs,
  mongodb,
  marketing,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "Empresa",
  },
  {
    id: "work",
    title: "Proyectos",
  },
  {
    id: "contact",
    title: "Contacto",
  },
];

const services: TService[] = [
  {
    id: "software",
    icon: web,
  },
  {
    id: "automation",
    icon: backend,
  },
  {
    id: "websites",
    icon: mobile,
  },
  {
    id: "consulting",
    icon: creator,
  },
  {
    id: "marketing",
    icon: marketing,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML",
    icon: html,
  },
  {
    name: "CSS",
    icon: css,
  },
  {
    name: "Java",
    icon: backend,
  },
  {
    name: "React",
    icon: reactjs,
  },
  {
    name: "Vue",
    icon: creator,
  },
  {
    name: "Firebase",
    icon: mobile,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
];

const experiences: TExperience[] = [];

const testimonials: TTestimonial[] = [];

const projects: TProject[] = [
  {
    name: "Concepto | Gestión de gimnasios",
    description:
      "Sistema privado para Grupo AFP que reúne alumnos, actividades, abonos, facturación y gestión por sucursal. Sus paneles de administración y profesores permiten seguir asistencias, crear planes de entrenamiento y registrar evaluaciones.",
    tags: [
      { name: "sistema", color: "blue-text-gradient" },
      { name: "gestión", color: "green-text-gradient" },
      { name: "gimnasios", color: "pink-text-gradient" },
    ],
    image: "/projects/concepto-actividades.jpg",
    images: [
      "/projects/concepto-actividades.jpg",
      "/projects/concepto-alumnos.jpg",
      "/projects/concepto-facturacion.jpg",
      "/projects/concepto-packs.jpg",
      "/projects/concepto-profesor-panel.jpg",
      "/projects/concepto-planes.jpg",
      "/projects/concepto-rutinas.jpg",
      "/projects/concepto-evaluaciones.jpg",
    ],
    isPrivate: true,
  },
  {
    name: "Complejo Don H",
    description:
      "Sitio web para complejo turístico con una estética visual centrada en piscina, instalaciones y ubicación. La página organiza servicios, galería, mapa, testimonios y contacto para facilitar reservas directas.",
    tags: [
      {
        name: "web",
        color: "blue-text-gradient",
      },
      {
        name: "turismo",
        color: "green-text-gradient",
      },
      {
        name: "reservas",
        color: "pink-text-gradient",
      },
    ],
    image: "/projects/complejo-don-h-1.png",
    images: [
      "/projects/complejo-don-h-1.png",
      "/projects/complejo-don-h-2.png",
      "/projects/complejo-don-h-3.png",
      "/projects/complejo-don-h-4.png",
      "/projects/complejo-don-h-5.png"
    ],
    projectUrl: "https://complejodonh.com.ar",
  },
  {
    name: "Lic. Belén Santa Cruz",
    description:
      "Sitio profesional para kinesiología respiratoria con diseño claro, sanitario y cercano. Presenta experiencia, especialidades, ubicación y llamados a contacto para solicitar turnos.",
    tags: [
      {
        name: "web",
        color: "blue-text-gradient",
      },
      {
        name: "salud",
        color: "green-text-gradient",
      },
      {
        name: "turnos",
        color: "pink-text-gradient",
      },
    ],
    image: "/projects/belen-santacruz-1.png",
    images: [
      "/projects/belen-santacruz-1.png",
      "/projects/belen-santacruz-2.png",
      "/projects/belen-santacruz-3.png",
      "/projects/belen-santacruz-4.png",
      "/projects/belen-santacruz-5.png"
    ],
    projectUrl: "https://belensantacruz.com.ar",
  },
  {
    name: "Melisa Santa Cruz",
    description:
      "Plataforma audiovisual para exhibir fotografía y video con foco en impacto visual y conversión. La interfaz prioriza piezas multimedia, velocidad de carga y accesos rápidos a contacto.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "vite",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: "/meli1.webp",
    images: [
      "/meli1.webp",
      "/meli2.webp",
      "/meli3.webp",
      "/meli4.webp",
      "/meli5.webp",
      "/meli6.webp",
    ],
    isPrivate: true,
  },
  {
    name: "Kinegest",
    description:
      "Sistema de gestión integral para consultorios de kinesiología y rehabilitación. Centraliza turnos, pacientes, evolución física e historias clínicas en una PWA privada con acceso seguro.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "pwa",
        color: "pink-text-gradient",
      },
      {
        name: "firebase",
        color: "orange-text-gradient",
      },
    ],
    image: "/kinegest-1.webp",
    images: [
      "/kinegest-1.webp",
      "/kinegest-2.webp",
      "/kinegest-3.webp",
      "/kinegest-4.webp",
      "/kinegest-5.webp",
    ],
    isPrivate: true,
  },
  {
    name: "Lic. Sofía Burgos",
    description:
      "Sitio web profesional para la Licenciada Sofía Burgos. Presenta información detallada sobre sus servicios, especialidades y vías de contacto de manera clara y accesible.",
    tags: [
      {
        name: "web",
        color: "blue-text-gradient",
      },
      {
        name: "profesional",
        color: "green-text-gradient",
      },
    ],
    image: "/licsofburgos-1.png",
    images: [
      "/licsofburgos-1.png",
      "/licsofburgos-2.png",
      "/licsofburgos-3.png",
      "/licsofburgos-4.png",
      "/licsofburgos-5.png",
      "/licsofburgos-6.png",
      "/licsofburgos-7.png",
      "/licsofburgos-8.png",
      "/licsofburgos-9.png",
      "/licsofburgos-10.png",
      "/licsofburgos-11.png",
      "/licsofburgos-12.png",
      "/licsofburgos-13.png"
    ],
    projectUrl: "https://licsofburgos.netlify.app/",
  },
  {
    name: "Reservas RC",
    description:
      "Sistema web privado para la gestión eficiente de reservas y turnos. Permite administrar el calendario de manera ágil a través de una plataforma intuitiva y segura.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "sistema",
        color: "pink-text-gradient",
      },
      {
        name: "reservas",
        color: "orange-text-gradient",
      },
    ],
    image: "/reservasrc-1.png",
    images: [
      "/reservasrc-1.png",
      "/reservasrc-2.png",
      "/reservasrc-3.png",
      "/reservasrc-4.png",
      "/reservasrc-5.png",
      "/reservasrc-6.png",
      "/reservasrc-7.png"
    ],
    isPrivate: true,
  },
];

export { services, technologies, experiences, testimonials, projects };
