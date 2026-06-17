/**
 * Datos personales del portafolio
 * Edita este archivo para actualizar tu información en todo el sitio.
 */
export const profile = {
  name: "Dayana Nikole Carrión Espinoza",
  title: "Desarrolladora de Software Web",
  location: "Carabayllo, Lima — Perú",
  tagline:
    "Estudiante de Desarrollo de Software en SENATI con experiencia en análisis, diseño y desarrollo de sistemas web de gestión empresarial, ERP y aplicaciones orientadas a procesos reales.",
  email: "dayanacarrionespinoza@gmail.com",
  phone: "+51 977 586 586",
  linkedin: "https://www.linkedin.com/in/dayana-carrión-espinoza",
  github: "",
  cvUrl: "assets/cv/CV DAYANA NIKOLE CARRIÓN ESPINOZA.pdf",

  hero: {
    photo: "assets/images/profile/photo.png",
    photoAlt: "Dayana Nikole Carrión Espinoza — Desarrolladora de software",
  },

  about: {
    intro:
      "Soy estudiante del quinto semestre de Desarrollo de Software en SENATI, con experiencia práctica en el análisis, diseño y desarrollo de aplicaciones web y sistemas de gestión empresarial. He participado en la construcción de soluciones para gestión de pacientes, citas, inventario y un ERP web orientado a ventas, compras, caja y control de stock.",
    experience:
      "He trabajado como desarrolladora en Maquimpower, donde implementé módulos de un ERP web con React y APIs REST, y como programadora en APM Inversiones, desarrollando un sistema de gestión para un centro de reflexoterapia con PHP y Python. En ambos entornos participé en todo el ciclo de desarrollo, desde historias de usuario hasta la entrega funcional.",
    workStyle:
      "Trabajo con metodologías ágiles (Scrum), historias de usuario y control de versiones con Git. Me enfoco en entender el problema del negocio antes de codear, escribir código mantenible y colaborar de forma clara con el equipo.",
    learning:
      "Me encuentro en formación continua en SENATI y complemento mi aprendizaje con práctica en proyectos reales. Actualmente profundizo en desarrollo full stack, integración de APIs, arquitectura de sistemas y buenas prácticas de software.",
    passion:
      "Me motiva transformar procesos empresariales en soluciones digitales útiles: sistemas que ahorren tiempo, reduzcan errores y faciliten la toma de decisiones en equipos de trabajo reales.",
    technologiesHighlight: [
      "React",
      "JavaScript",
      "PHP",
      "Python",
      "MySQL",
      "HTML",
      "CSS",
      "C#",
      "Git",
      "APIs REST",
    ],
  },

  contact: {
    successMessage: "¡Gracias! Tu mensaje ha sido enviado correctamente. Te responderé pronto.",
    errorMessage:
      "No se pudo enviar el mensaje. Por favor intenta de nuevo o contáctame por WhatsApp.",
  },

  /** Botón flotante de WhatsApp — número sin + ni espacios (código país + número) */
  whatsapp: {
    number: "51977586586",
    defaultMessage:
      "Hola Dayana, vi tu portafolio web y me gustaría contactarte. Mi nombre es ",
  },

  seo: {
    title: "Dayana Nikole Carrión Espinoza | Desarrolladora de Software Web",
    description:
      "Desarrolladora de software web en Lima. Experiencia en sistemas ERP, gestión empresarial, React, PHP, Python, MySQL y APIs REST. Estudiante de Desarrollo de Software en SENATI.",
    url: "https://dayanacarrionespinoza.com",
    ogImage: "assets/images/og-image.jpg",
  },

  footer: {
    year: new Date().getFullYear(),
    quickLinks: [
      { label: "Inicio", href: "#inicio" },
      { label: "Sobre mí", href: "#sobre-mi" },
      { label: "Proyectos", href: "#proyectos" },
      { label: "Contacto", href: "#contacto" },
    ],
    social: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/dayana-carrión-espinoza", icon: "linkedin" },
      { label: "Correo", href: "mailto:dayanacarrionespinoza@gmail.com", icon: "email" },
    ],
  },
};
