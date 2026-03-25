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
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "Sobre mí",
  },
  {
    id: "work",
    title: "Trabajo",
  },
  {
    id: "contact",
    title: "Contacto",
  },
];

const services: TService[] = [
  {
    title: "Desarrollador de Soluciones Tecnológicas Empresariales",
    icon: web,
  },
  {
    title: "Optimización de Procesos Digitales",
    icon: backend,
  },
  {
    title: "Desarrollo Web Orientado a Resultados",
    icon: mobile,
  },
  {
    title: "Consultoría Tecnológica B2B",
    icon: creator,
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

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "Melisa Santa Cruz",
    description:
      "Plataforma Audiovisual de Alta Conversión. Desarrollo de una plataforma web optimizada para alto rendimiento visual. El reto era exhibir fotografía y video de drones en máxima resolución sin sacrificar los tiempos de carga. Se implementó una arquitectura de carga rápida y se diseñó una interfaz con llamados a la acción (CTAs) estratégicos hacia WhatsApp, optimizando el embudo de conversión y agilizando la contratación de servicios.",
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
    sourceCodeLink: "https://github.com/",
  },
  {
    name: "Kinegest",
    description:
      "Sistema de gestión integral a medida para optimizar flujos de trabajo en consultorios de kinesiología y rehabilitación. Desarrollado como PWA (Progressive Web App), permite su instalación nativa en cualquier dispositivo. Centraliza la administración de turnos, evolución física de pacientes e historias clínicas, brindando a la profesional acceso inmediato y seguro desde cualquier lugar.",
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
    sourceCodeLink: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
