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
    title: "GJR Desarrollos",
    fullName: "GJR Desarrollos",
    email: "franciscorocchia@gmail.com",
  },
  hero: {
    name: "GJR Desarrollos",
    p: ["Software a medida", "para potenciar tu negocio"],
  },
  contact: {
    p: "Hablemos de tu proyecto",
    h2: "Contacto.",
    form: {
      name: {
        span: "Tu Nombre",
        placeholder: "¿Cómo te llamas?",
      },
      email: { span: "Tu Email", placeholder: "¿Cuál es tu email?" },
      message: {
        span: "Tu Mensaje",
        placeholder: "¿Qué necesitas desarrollar?",
      },
    },
  },
  sections: {
    about: {
      p: "Empresa",
      h2: "Soluciones digitales a medida.",
      content:
        "En GJR Desarrollos creamos sitios web, sistemas privados y herramientas digitales pensadas para mejorar procesos reales. También combinamos estrategia de marca, redes sociales, contenidos y campañas para atraer clientes, convertir oportunidades y fomentar la fidelización.",
    },
    experience: {
      p: "Trayectoria",
      h2: "Experiencia.",
    },
    feedbacks: {
      p: "Testimonios de clientes",
      h2: "Opiniones.",
    },
    works: {
      p: "Casos de éxito",
      h2: "Proyectos.",
      content:
        "Una selección de webs públicas y sistemas privados desarrollados para clientes de distintos rubros.",
    },
  },
};
