type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Francisco Rocchia — Soluciones Tecnológicas",
    fullName: "Francisco Rocchia",
    email: "franciscorocchia@gmail.com",
  },
  hero: {
    name: "Francisco Rocchia",
    p: ["Desarrollo soluciones tecnológicas", "que optimizan procesos empresariales"],
  },
  contact: {
    p: "Ponte en contacto",
    h2: "Contacto.",
    form: {
      name: {
        span: "Tu Nombre",
        placeholder: "¿Cómo te llamas?",
      },
      email: { span: "Tu Email", placeholder: "¿Cuál es tu email?" },
      message: {
        span: "Tu Mensaje",
        placeholder: "¿Qué quieres decirme?",
      },
    },
  },
  sections: {
    about: {
      p: "Introducción",
      h2: "Visión General.",
      content: `Diseño web orientado a resultados para personas reales. Desarrollo herramientas digitales que optimizan procesos empresariales, mejoran la eficiencia operativa y generan valor medible para organizaciones.`,
    },
    experience: {
      p: "Mi trayectoria profesional",
      h2: "Experiencia Laboral.",
    },
    feedbacks: {
      p: "Testimonios de clientes",
      h2: "Opiniones.",
    },
    works: {
      p: "Casos de éxito",
      h2: "Proyectos.",
      content: `Proyectos que demuestran mi capacidad para resolver desafíos complejos mediante soluciones tecnológicas personalizadas.`,
    },
  },
};
